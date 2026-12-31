function downloadProgrammeZip(rows, filename, hasSemester = true, programmeField = "Programme") {
  const groups = {};

  rows.forEach(row => {
    const programme = row[programmeField]?.trim() || "Other";

    if (!groups[programme]) {
      groups[programme] = [];
    }

    groups[programme].push(row);
  });

  const zip = new JSZip();

  Object.keys(groups).sort().forEach(programme => {
    const headers = [
  "Sl. No.",
  "Form No.",
  "Name",
  "Gender",
  "Year of Passing",
  ...(hasSemester ? ["Semester"] : []),
 programmeField
];

    const data = groups[programme].map((row, index) => [
  index + 1,
  row["Form No."] || "",
  row["Name"] || "",
  row["Gender"] || "",
  row["Year of Passing"] || "",
  ...(hasSemester ? [row["Semester"] || ""] : []),
  row[programmeField] || ""
]);

    const csv = Papa.unparse([headers, ...data]);

    const safeName = programme.replace(/[<>:"\/\\|?*\x00-\x1F]/g, "_");

    zip.file(`${safeName}.csv`, "\uFEFF" + csv);
  });

  zip.generateAsync({ type: "blob" }).then(blob => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}
async function downloadProgrammeWordZip(rows, filename, programmeField = "Programme") {
  const groups = {};

  rows.forEach(row => {
  const programme = row[programmeField]?.trim() || "Other";  

    if (!groups[programme]) {
      groups[programme] = [];
    }

    groups[programme].push(row);
  });

  const zip = new JSZip();

  for (const programme of Object.keys(groups).sort()) {
    const safeName = programme.replace(/[<>:"\/\\|?*\x00-\x1F]/g, "_");
groups[programme].sort((a, b) =>
  (a["Name"] || "").localeCompare(b["Name"] || "", undefined, {
    sensitivity: "base"
  })
);
    const blob = await window.downloadWord(
      groups[programme],
      false,
      null
    );

    zip.file(`${safeName}.docx`, blob);
  }

  const zipBlob = await zip.generateAsync({ type: "blob" });

  const url = URL.createObjectURL(zipBlob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
window.downloadProgrammeWordZip = downloadProgrammeWordZip;
