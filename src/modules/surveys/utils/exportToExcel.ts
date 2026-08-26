import * as XLSX from "xlsx";
import { ExportRow } from "../api/exportApi";

export const exportToExcel = (
  rows: ExportRow[],
  headers: string[],
  fileName: string,
) => {
  const excelData = rows.map((row) => {
    const answers = Object.values(row.answers);

    const item: Record<string, string> = {
      "Respondent Name": row.respondentName,
      "Respondent Email": row.respondentEmail,
      "Submitted At": new Date(row.submittedAt).toLocaleDateString(),
    };

    headers.forEach((header, index) => {
      item[header] = answers[index] ?? "";
    });

    return item;
  });
  
  const worksheet = XLSX.utils.json_to_sheet(excelData);

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Responses");
  console.log(worksheet);
  XLSX.writeFile(workbook, `${fileName}.xlsx`);
};
