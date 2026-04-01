/**
 * CSV escaping for Excel compatibility:
 * - Unquoted YYYY-MM-DD can be interpreted as arithmetic (2026-03-28 → 1995), so ISO dates are always quoted.
 * - Leading apostrophe makes Excel store the cell as text, so you don't get ##### when the column is narrow
 *   (Excel was formatting quoted dates as date serials, which need more width than default column A).
 * - UTF-8 BOM helps Excel on Windows detect encoding and split columns correctly.
 */
function escapeCsvCell(value) {
  const s = String(value ?? '');
  const isIsoDate = /^\d{4}-\d{2}-\d{2}$/.test(s);
  if (isIsoDate) {
    const textForExcel = `'${s}`;
    return `"${textForExcel.replace(/"/g, '""')}"`;
  }
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function transactionsToCsv(rows) {
  const headers = ['date', 'category', 'type', 'amount', 'note'];
  const lines = [headers.map((h) => escapeCsvCell(h)).join(',')];
  for (const t of rows) {
    lines.push(
      [
        escapeCsvCell(t.date),
        escapeCsvCell(t.category),
        escapeCsvCell(t.type),
        escapeCsvCell(t.amount),
        escapeCsvCell(t.note),
      ].join(',')
    );
  }
  // BOM so Excel recognizes UTF-8; CRLF line endings for Windows
  return '\uFEFF' + lines.join('\r\n');
}

export function downloadText(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadTransactionsCsv(rows) {
  const stamp = new Date().toISOString().slice(0, 10);
  downloadText(`transactions-${stamp}.csv`, transactionsToCsv(rows), 'text/csv;charset=utf-8');
}

export function downloadTransactionsJson(rows) {
  const stamp = new Date().toISOString().slice(0, 10);
  downloadText(
    `transactions-${stamp}.json`,
    JSON.stringify(rows, null, 2),
    'application/json;charset=utf-8'
  );
}
