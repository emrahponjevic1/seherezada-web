import {
  PDFDocument, PDFHexString, PDFName, beginText, endText, moveText, rgb,
  setFillingColor, setFontAndSize, showText,
} from './vendor/pdf-lib.js';

const accented = [
  ['Č', 'Ccaron'], ['č', 'ccaron'], ['Š', 'Scaron'],
  ['š', 'scaron'], ['Ž', 'Zcaron'], ['ž', 'zcaron'],
];

function registerFont(pdf, baseFont) {
  const {context} = pdf;
  // Reserve unused WinAnsi bytes and map them back to Unicode for copy and search.
  const differences = [128, ...accented.map(([, glyph]) => PDFName.of(glyph))];
  const mappings = accented.map(([character], index) =>
    `<${(128 + index).toString(16)}> <${character.charCodeAt(0).toString(16).padStart(4, '0')}>`,
  );
  mappings.push('<D7> <00D7>');
  const unicode = context.register(context.flateStream(`
/CIDInit /ProcSet findresource begin
12 dict begin begincmap
/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def
/CMapName /CocktaReport def
/CMapType 2 def
1 begincodespacerange
<00> <FF>
endcodespacerange
1 beginbfrange
<20> <7E> <0020>
endbfrange
${mappings.length} beginbfchar
${mappings.join('\n')}
endbfchar
endcmap CMapName currentdict /CMap defineresource pop end end`));
  return context.register(context.obj({
    Type: 'Font',
    Subtype: 'Type1',
    BaseFont: baseFont,
    Encoding: {Type: 'Encoding', BaseEncoding: 'WinAnsiEncoding', Differences: differences},
    ToUnicode: unicode,
  }));
}

function encode(text) {
  const bytes = Array.from(String(text).replace(/\s/gu, ' '), character => {
    const index = accented.findIndex(([letter]) => letter === character);
    return index === -1 ? character.charCodeAt(0) : 128 + index;
  });
  return PDFHexString.of(bytes.map(byte => byte.toString(16).padStart(2, '0')).join(''));
}

const paper = [595.28, 841.89];
const margin = 42;
const usableWidth = paper[0] - 2 * margin;
const ink = rgb(.028, .23, .31);
const blue = rgb(.275, .667, .827);
const yellow = rgb(.96, .80, .13);
const lightBlue = rgb(.90, .96, .98);

export async function createReport(data, timeFormat) {
  const pdf = await PDFDocument.create();
  pdf.setTitle('Poročilo Kolo sreče');
  pdf.setCreationDate(new Date(data.createdAt));
  const regular = registerFont(pdf, 'Helvetica');
  const bold = registerFont(pdf, 'Helvetica-Bold');
  const regularKey = PDFName.of('Regular');
  const boldKey = PDFName.of('Bold');
  let page;
  let y;

  function text(value, x, baseline, size, strong = false) {
    page.pushOperators(
      beginText(), setFillingColor(ink), setFontAndSize(strong ? boldKey : regularKey, size),
      moveText(x, baseline), showText(encode(value)), endText(),
    );
  }

  function newPage() {
    page = pdf.addPage(paper);
    page.node.setFontDictionary(regularKey, regular);
    page.node.setFontDictionary(boldKey, bold);
    page.drawRectangle({x: 0, y: paper[1] - 12, width: paper[0], height: 12, color: blue});
    text('Kolo sreče', margin, 783, 27, true);
    text('Cockta × Šeherezada', margin, 763, 12, true);
    text('Izvoz: ' + timeFormat.format(data.createdAt) + ' (Ljubljana)', margin, 743, 10);
    text('Stran ' + pdf.getPageCount(), margin, 27, 9);
    y = 715;
  }

  function row(values, columns, {header = false, stripe = false} = {}) {
    if (header || stripe) {
      page.drawRectangle({x: margin, y: y - 16, width: usableWidth, height: 22, color: header ? yellow : lightBlue});
    }
    values.forEach((value, idx) => text(value, margin + columns[idx], y - 9, 10, header));
    y -= 22;
  }

  function historyHeading() {
    text('Zgodovina vrtenj', margin, y, 15, true);
    y -= 18;
    row(['Igra', 'Datum in čas', 'Izid'], [9, 65, 265], {header: true});
  }

  newPage();
  text('Povzetek', margin, y, 15, true);
  y -= 18;
  row(['Odigrane igre', 'Dobitki', 'Brez dobitka'], [9, 185, 351], {header: true});
  row([data.games.total, data.games.wins, data.games.total - data.games.wins], [9, 185, 351], {stripe: true});
  y -= 12;
  text('Zaloga nagrad', margin, y, 15, true);
  y -= 18;
  const stockColumns = [9, 315, 432];
  row(['Nagrada', 'Začetna zaloga', 'Preostalo'], stockColumns, {header: true});
  data.stock.forEach((entry, index) => row(entry, stockColumns, {stripe: index % 2 === 0}));
  const starting = data.stock.reduce((sum, entry) => sum + entry[1], 0);
  const remaining = data.stock.reduce((sum, entry) => sum + entry[2], 0);
  row(['Skupaj', starting, remaining], stockColumns, {stripe: true});
  y -= 16;

  historyHeading();
  if (!data.spins.length) row(['Ni zabeleženih vrtenj.'], [9]);
  data.spins.forEach((spin, index) => {
    if (y < 65) {
      newPage();
      historyHeading();
    }
    row([spin.number, timeFormat.format(spin.playedAt), spin.result], [9, 65, 265], {stripe: index % 2 === 0});
  });
  return new Blob([await pdf.save()], {type: 'application/pdf'});
}
