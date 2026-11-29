import './vendor/jszip.min.js';

const xmlHeader = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const sheetNamespace = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const packageRelationships = 'http://schemas.openxmlformats.org/package/2006/relationships';
const officeRelationships = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const dateParts = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Ljubljana', year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
});

function dateCell(timestamp) {
  const parts = Object.fromEntries(dateParts.formatToParts(timestamp).map(({type, value}) => [type, value]));
  const localTime = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second);
  return {date: localTime / 86400000 + 25569};
}

function escapeXml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function createSheet(rows, widths) {
  const columns = widths.map((width, idx) =>
    `<col min="${idx + 1}" max="${idx + 1}" width="${width}" customWidth="1"/>`,
  ).join('');
  const data = rows.map((values, idx) => {
    const number = idx + 1;
    const cells = values.map((value, col) => {
      const ref = String.fromCharCode(65 + col) + number;
      if (typeof value === 'number') return `<c r="${ref}"><v>${value}</v></c>`;
      if (typeof value === 'object') return `<c r="${ref}" s="2"><v>${value.date}</v></c>`;
      return `<c r="${ref}" t="inlineStr"${idx === 0 ? ' s="1"' : ''}><is><t>${escapeXml(value)}</t></is></c>`;
    }).join('');
    return `<row r="${number}">${cells}</row>`;
  }).join('');
  return `${xmlHeader}<worksheet xmlns="${sheetNamespace}">
<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
<cols>${columns}</cols><sheetData>${data}</sheetData>
<autoFilter ref="A1:${String.fromCharCode(64 + widths.length)}${rows.length}"/>
</worksheet>`;
}

export async function createReport(data) {
  const zip = new window.JSZip();
  const sheets = [
    {name: 'Povzetek', widths: [27, 24], rows: [
      ['Kazalnik', 'Vrednost'],
      ['Izvoz (Ljubljana)', dateCell(data.createdAt)],
      ['Odigrane igre', data.games.total],
      ['Dobitki', data.games.wins],
      ['Brez dobitka', data.games.total - data.games.wins],
      ['Vrtenja v zgodovini', data.spins.length],
    ]},
    {name: 'Zaloga', widths: [28, 19, 15], rows: [
      ['Nagrada', 'Začetna zaloga', 'Preostalo'],
      ...data.stock,
      ['Skupaj', data.stock.reduce((n, row) => n + row[1], 0), data.stock.reduce((n, row) => n + row[2], 0)],
    ]},
    {name: 'Zgodovina', widths: [12, 27, 32], rows: [
      ['Igra', 'Datum in čas (Ljubljana)', 'Izid'],
      ...data.spins.map(spin => [spin.number, dateCell(spin.playedAt), spin.result]),
    ]},
  ];
  const registration = sheets.map(({name}, index) =>
    `<sheet name="${name}" sheetId="${index + 1}" r:id="rId${index + 1}"/>`,
  ).join('');
  const overrides = sheets.map((_, index) =>
    `<Override PartName="/xl/worksheets/sheet${index + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`,
  ).join('');
  const relationships = sheets.map((_, index) =>
    `<Relationship Id="rId${index + 1}" Type="${officeRelationships}/worksheet" Target="worksheets/sheet${index + 1}.xml"/>`,
  ).join('');

  zip.file('[Content_Types].xml', `${xmlHeader}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
${overrides}</Types>`);
  zip.file('_rels/.rels', `${xmlHeader}<Relationships xmlns="${packageRelationships}">
<Relationship Id="rId1" Type="${officeRelationships}/officeDocument" Target="xl/workbook.xml"/></Relationships>`);
  zip.file('xl/workbook.xml', `${xmlHeader}<workbook xmlns="${sheetNamespace}" xmlns:r="${officeRelationships}">
<bookViews><workbookView/></bookViews><sheets>${registration}</sheets></workbook>`);
  zip.file('xl/_rels/workbook.xml.rels', `${xmlHeader}<Relationships xmlns="${packageRelationships}">${relationships}
<Relationship Id="rId4" Type="${officeRelationships}/styles" Target="styles.xml"/></Relationships>`);
  zip.file('xl/styles.xml', `${xmlHeader}<styleSheet xmlns="${sheetNamespace}">
<numFmts count="1"><numFmt numFmtId="164" formatCode="dd.mm.yyyy hh:mm:ss"/></numFmts>
<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FF073C50"/><name val="Calibri"/></font></fonts>
<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF5CD21"/><bgColor indexed="64"/></patternFill></fill></fills>
<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`);
  sheets.forEach(({rows, widths}, index) => zip.file(`xl/worksheets/sheet${index + 1}.xml`, createSheet(rows, widths)));
  return zip.generateAsync({
    type: 'blob', compression: 'DEFLATE',
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
}
