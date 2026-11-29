export async function downloadReport(format, data, timeFormat) {
  const {createReport} = await import(format === 'pdf' ? './report-pdf.js' : './report-xlsx.js');
  const file = await createReport(data, timeFormat);
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'kolo-srece-' + new Date(data.createdAt).toISOString().slice(0, 10) + '.' + format;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
