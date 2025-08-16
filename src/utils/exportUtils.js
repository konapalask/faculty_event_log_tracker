import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export function exportToExcel(data) {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Events");
  XLSX.writeFile(workbook, "event_data.xlsx");
}

export function exportToPDF(data) {
  const doc = new jsPDF();
  autoTable(doc, {
    head: [["Title", "Date", "Type"]],
    body: data.map(item => [item.title, item.date, item.type])
  });
  doc.save("event_data.pdf");
}
