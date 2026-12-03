// Excel column definitions — the ORDER here is the column order in the sheet.
// Change `header` to match your own Excel template's column titles.
// `list: true` means the value is an array and gets joined with ", ".
export const COLUMNS = [
  { key: 'name', header: 'Name*' },
  { key: 'contactNumber', header: 'Contact Number*' },
  { key: 'email', header: 'Email ID*' },
  { key: 'source', header: 'Source*' },
  { key: 'totalExperience', header: 'Total Experience in years*', numeric: true },
  { key: 'relevantExperience', header: 'Relevant Experience in years*', numeric: true },
  { key: 'skill', header: 'Skill*', list: true },
  { key: 'subSkill', header: 'Sub Skill*', list: true },
  { key: 'communicationSkill', header: 'Communication Skill*' },
  { key: 'noticePeriod', header: 'Notice Period (Months or Days)*' },
  { key: 'education', header: 'Education including Passed Year*' },
  { key: 'currentLocation', header: 'Current Location*' },
  { key: 'preferredLocation', header: 'Preferred Location*' },
  { key: 'currentCTC', header: 'Current CTC*' },
  { key: 'expectedCTC', header: 'Expected CTC*' },
  { key: 'currentCompany', header: 'Current Company*' },
  { key: 'clientsWorked', header: 'Clients Worked*', list: true },
  { key: 'holdingOffers', header: 'Holding Offers & Details*' },
  { key: 'technicalCompetency', header: 'Technical Competency*' },
  { key: 'recruiterComments', header: "Recruiter's Comments and Recommendation*" },
  { key: 'trackingHistory', header: 'Tracking History*' },
  { key: 'resumeFile', header: 'Upload Resume*' },
  { key: 'recruiterName', header: 'Recruiter Name*' },
  { key: 'submissionDate', header: 'Submission Date', date: true },
  { key: 'status', header: 'Status*' },
  { key: 'scheduleInterview', header: 'Schedule Interview', link: true },
];

export const STATUS_OPTIONS = ['Shortlisted', 'Rejected'];

// Opens a pre-filled "new event" page in Google Calendar. Add Google Meet there with one click
// ("Add Google Meet video conferencing"); many Workspace accounts add it automatically.
// Keep this function identical to scheduleUrl() in client/src/fields.js.
export function scheduleUrl(row) {
  const skill = Array.isArray(row.skill) ? row.skill.slice(0, 3).join(', ') : String(row.skill || '');
  const details = [
    `Candidate: ${row.name || ''}`,
    row.contactNumber && `Phone: ${row.contactNumber}`,
    skill && `Skills: ${skill}`,
    row.currentCompany && `Current company: ${row.currentCompany}`,
  ]
    .filter(Boolean)
    .join('\n');
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Interview: ${row.name || 'Candidate'}`,
    details,
  });
  if (row.email) params.set('add', row.email);
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
