import * as XLSX from 'xlsx';
import { NominationEntry, ProductionCrewEntry } from '../types';

export function exportSubmissionsToExcel(
  nominations: NominationEntry[],
  crewEntries: ProductionCrewEntry[],
  customFilename?: string
) {
  // 1. Prepare Nominations Sheet
  const nominationsData = nominations.map((nom, index) => ({
    'S.No': index + 1,
    'Entry ID': nom.id,
    'Full Name': nom.fullName,
    'Email Address': nom.email,
    'Phone Number': nom.phone,
    'Age': nom.age,
    'Current City/Region': nom.city,
    'Role / Category': nom.roleCategory,
    'Status': nom.status,
    'Submission Date': nom.submittedAt,
    'Portfolio / Showreel URL': nom.portfolioUrl,
    'Audition / Audio Link': nom.auditionLink || 'N/A',
    'Script / Sample Link': nom.scriptAttachmentUrl || 'N/A',
    'Availability for Gulmarg': nom.availableForGulmarg ? 'Yes (Confirmed)' : 'Partial',
    'Preferred Dates': nom.preferredDates,
    'Emergency Contact': nom.emergencyContact,
    'Previous Work / Experience': nom.previousWork,
    'Why Full of Life & Kashmir': nom.whyFullOfLife,
    'Executive Reviewer Notes': nom.reviewerNotes || 'None'
  }));

  // 2. Prepare Crew Sheet
  const crewData = crewEntries.map((crew, index) => ({
    'S.No': index + 1,
    'Crew ID': crew.id,
    'Full Name': crew.fullName,
    'Email Address': crew.email,
    'Phone Number': crew.phone,
    'Current City': crew.city,
    'Department': crew.department,
    'Years Experience': crew.yearsOfExperience,
    'Status': crew.status,
    'Submission Date': crew.submittedAt,
    'High Altitude Snow Experience': crew.highAltitudeExperience,
    'Equipment Owned / Handled': crew.equipmentOwnedOrHandled,
    'Portfolio / Reel Link': crew.portfolioUrl,
    'Previous Movie / TV Credits': crew.previousCredits,
    'Motivation for Gulmarg Shoot': crew.motivationForGulmarg,
    'Available Full 45-Day Trip': crew.availableForFullTrip ? 'Yes' : 'No',
    'Emergency Contact': crew.emergencyContact,
    'Executive Reviewer Notes': crew.reviewerNotes || 'None'
  }));

  // 3. Prepare Executive Summary Sheet
  const summaryData = [
    { 'Metric / Parameter': 'Movie Studio', 'Value': 'Chehra Films' },
    { 'Metric / Parameter': 'Feature Film Title', 'Value': 'Full of Life' },
    { 'Metric / Parameter': 'Location & Trip Title', 'Value': 'Gulmarg, Kashmir' },
    { 'Metric / Parameter': 'Nomination Deadline', 'Value': 'October 15, 2026' },
    { 'Metric / Parameter': 'Principal Shooting Window', 'Value': 'December 2026 – February 2027 (Sub-zero Snow Schedule)' },
    { 'Metric / Parameter': 'Executive Recipient Email', 'Value': 'sachinpareek026@gmail.com' },
    { 'Metric / Parameter': 'Total Movie Nominations Received', 'Value': nominations.length },
    { 'Metric / Parameter': 'Total Production Crew Applicants', 'Value': crewEntries.length },
    { 'Metric / Parameter': 'Total Database Entries', 'Value': nominations.length + crewEntries.length },
    { 'Metric / Parameter': 'Shortlisted / Selected Candidates', 'Value': [...nominations, ...crewEntries].filter(e => e.status === 'Shortlisted' || e.status === 'Selected').length },
    { 'Metric / Parameter': 'Report Generated On', 'Value': new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'full', timeStyle: 'medium' }) }
  ];

  // Build Workbook
  const workbook = XLSX.utils.book_new();

  // Add Executive Summary sheet
  const summaryWorksheet = XLSX.utils.json_to_sheet(summaryData);
  XLSX.utils.book_append_sheet(workbook, summaryWorksheet, 'Executive Summary');

  // Add Nominations sheet
  const nomWorksheet = XLSX.utils.json_to_sheet(nominationsData.length > 0 ? nominationsData : [{ 'Notice': 'No nominations recorded yet' }]);
  XLSX.utils.book_append_sheet(workbook, nomWorksheet, 'Movie Nominations');

  // Add Crew sheet
  const crewWorksheet = XLSX.utils.json_to_sheet(crewData.length > 0 ? crewData : [{ 'Notice': 'No crew applications recorded yet' }]);
  XLSX.utils.book_append_sheet(workbook, crewWorksheet, 'Production Crew');

  // Set column widths for readability
  const setCols = (ws: XLSX.WorkSheet) => {
    ws['!cols'] = [
      { wch: 6 },
      { wch: 14 },
      { wch: 22 },
      { wch: 28 },
      { wch: 18 },
      { wch: 16 },
      { wch: 26 },
      { wch: 14 },
      { wch: 18 },
      { wch: 35 },
      { wch: 35 },
      { wch: 35 },
      { wch: 45 }
    ];
  };

  setCols(nomWorksheet);
  setCols(crewWorksheet);
  summaryWorksheet['!cols'] = [{ wch: 35 }, { wch: 45 }];

  // File naming
  const dateStr = new Date().toISOString().split('T')[0];
  const filename = customFilename || `Chehra_Films_Full_Of_Life_Entries_Gulmarg_${dateStr}.xlsx`;

  // Write file to user machine
  XLSX.writeFile(workbook, filename);
  return filename;
}

export function exportSingleSheetCSV(data: any[], filename: string) {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const csvOutput = XLSX.utils.sheet_to_csv(worksheet);
  const blob = new Blob([csvOutput], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
