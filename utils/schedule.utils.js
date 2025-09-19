const xlsx = require("xlsx");

exports.extractSchedulesMzuni = (fileBuffer, institutionId) => {
  const workbook = xlsx.read(fileBuffer, { type: "buffer" });
  const sheetNames = workbook.SheetNames;

  const schedules = [];

  sheetNames.forEach((sheetName) => {
    const sheet = workbook.Sheets[sheetName];
    const timetableData = xlsx.utils.sheet_to_json(sheet, { header: 1 });

    if (timetableData.length < 2) return;

    const day = timetableData[0][0] || sheetName; // First row, first cell
    const timeSlots = timetableData[1].slice(1); // Second row = times

    timetableData.slice(2).forEach((row, rowIndex) => {
      const programCell = row[0];
      if (!programCell) return;

      // Split program codes by "/", trim whitespace, remove empties
      const programCodes = programCell
        .split("/")
        .map((code) => code.trim())
        .filter(Boolean);

      let currentCourse = null;
      let currentLocation = null;
      let startTime = null;

      for (let colIndex = 0; colIndex < timeSlots.length; colIndex++) {
        const time = timeSlots[colIndex];
        const course = row[colIndex + 1]?.trim() || "";
        const locationRow = timetableData[rowIndex + 3] || [];
        const location = locationRow[colIndex + 1]?.trim() || "";

        if (
          currentCourse === course &&
          currentLocation === location &&
          course
        ) {
          // Extend the end time for consecutive slots of the same course
          const endTime = timeSlots[colIndex + 1] || time;
          schedules[schedules.length - 1].time = `${startTime}-${endTime}`;
        } else if (course) {
          startTime = time;
          const endTime = timeSlots[colIndex + 1] || time;

          schedules.push({
            institution: institutionId,
            programLevelCodes: programCodes, // <-- now an array of codes
            course,
            classRoom: location || "--",
            time: `${startTime}-${endTime}`,
            lecturer: "",
            day: day?.toLowerCase(),
          });

          currentCourse = course;
          currentLocation = location;
        } else {
          currentCourse = null;
          currentLocation = null;
        }
      }
    });
  });

  return schedules;
};

/**
 * Parses a timetable cell string to extract schedule details.
 * @param {string} cellText - The text from a single timetable cell (e.g., "A2-ENGD-1101-b&c").
 * @param {number} year - The current academic year (level).
 * @returns {object|null} An object with parsed data or null if invalid.
 */
function parseCell(cellText, year) {
  if (!cellText || typeof cellText !== "string") {
    return null;
  }

  // A regular expression to handle various formats robustly.
  // It captures: 1. Venue, 2. Course Code, 3. Program Codes
  const match = cellText.match(
    /^([a-zA-Z0-9\s]+)-([A-Z0-9]+(?:-[A-Z0-9]+)*)-(.*)$/
  );

  if (!match) {
    return null; // Does not match the expected format
  }

  const [, classRoom, course, programCodesRaw] = match;

  if (!programCodesRaw) {
    return null;
  }

  // Split codes by '&' or ',', trim them, and append the year.
  const programLevelCodes = programCodesRaw
    .split(/[&,]/)
    .map((code) => code.trim() + year)
    .filter(Boolean); // Remove any empty strings

  return {
    classRoom: classRoom.trim(),
    course: course.trim(),
    programLevelCodes,
  };
}

/**
 * Extracts schedule information from a MUST timetable file buffer.
 * @param {Buffer} fileBuffer - The buffer containing the CSV file data.
 * @param {string} institutionId - An identifier for the institution.
 * @returns {Array<object>} An array of schedule objects.
 */
exports.extractSchedulesMust = (fileBuffer, institutionId) => {
  const workbook = xlsx.read(fileBuffer, { type: "buffer" });
  const sheetName = workbook.SheetNames[0]; // Assuming data is on the first sheet
  const sheet = workbook.Sheets[sheetName];

  // Convert sheet to an array of arrays, using null for empty cells
  const data = xlsx.utils.sheet_to_json(sheet, { header: 1, defval: null });

  const schedules = [];
  let currentDay = null;
  let currentYear = null;
  let headerRow = null;
  const dayMapper = {
    mon: "monday",
    tue: "tuesday",
    wed: "wednesday",
    thu: "thursday",
    fri: "friday",
  };

  // First, locate the header row which defines the time slots
  for (const row of data) {
    if (
      String(row[0]).trim().toUpperCase() === "DAY" &&
      String(row[1]).trim().toUpperCase().startsWith("Y")
    ) {
      headerRow = row;
      break;
    }
  }

  if (!headerRow) {
    console.error("Error: Timetable header row ('DAY', 'YEAR') not found.");
    return [];
  }

  // Now, iterate through all rows to extract schedule data
  for (const row of data) {
    if (!row || row.length < 2) continue; // Skip empty or invalid rows

    // Update the current day if a new day is specified in the first column
    const potentialDay = String(row[0] || "").trim();
    if (["Mon", "Tue", "Wed", "Thu", "Fri"].includes(potentialDay)) {
      currentDay = potentialDay;
    }

    // Update the current year if specified in the second column
    const potentialYear = row[1] ? parseInt(row[1], 10) : null;
    if (potentialYear && !isNaN(potentialYear)) {
      currentYear = potentialYear;
    }

    // A row can only be processed if we know the current day and year
    if (!currentDay || !currentYear) continue;

    const processedCols = new Set();
    // Iterate through columns corresponding to time slots (starting from index 2)
    for (let col = 2; col < headerRow.length; col++) {
      if (
        processedCols.has(col) ||
        !headerRow[col] ||
        headerRow[col] === "Break"
      ) {
        continue;
      }

      const cellContent = row[col] ? String(row[col]).trim() : null;
      if (!cellContent) continue;

      const parsedData = parseCell(cellContent, currentYear);
      if (!parsedData) continue;

      // Find how many columns this class spans
      let endCol = col;
      while (endCol + 1 < headerRow.length && row[endCol + 1] === cellContent) {
        endCol++;
      }

      // Extract start and end times from the header row
      const startTime = String(headerRow[col]).split("-")[0];
      const endTime = String(headerRow[endCol]).split("-")[1];

      schedules.push({
        institution: institutionId,
        programLevelCodes: parsedData.programLevelCodes,
        course: parsedData.course,
        classRoom: parsedData.classRoom,
        time: `${startTime}-${endTime}`,
        lecturer: "", // Data not available in the source file
        day: dayMapper[currentDay.toLowerCase()],
      });

      // Mark the spanned columns as processed to avoid duplicates
      for (let i = col; i <= endCol; i++) {
        processedCols.add(i);
      }
    }
  }

  return schedules;
};
