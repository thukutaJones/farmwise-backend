const xlsx = require("xlsx");

exports.extractSchedulesMzuni = (fileBuffer, institutionId) => {
  const workbook = xlsx.read(fileBuffer, { type: "buffer" });
  const sheetNames = workbook.SheetNames;

  const schedules = [];

  // Helper to expand programs with trailing year
  const expandPrograms = (programCell) => {
    const cell = programCell.trim();
    const match = cell.match(/(\d+)\s*$/); // trailing digits

    if (!match) {
      // no trailing digits -> just split normally
      return cell.split("/").map((p) => p.trim()).filter(Boolean);
    }

    const year = match[1];
    const withoutYear = cell.slice(0, match.index);

    return withoutYear
      .split("/")
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => p + year);
  };

  sheetNames.forEach((sheetName) => {
    const sheet = workbook.Sheets[sheetName];
    const timetableData = xlsx.utils.sheet_to_json(sheet, { header: 1 });

    if (timetableData.length < 2) return;

    const day = timetableData[0][0] || sheetName; // First row, first cell
    const timeSlots = timetableData[1].slice(1); // Second row = times

    timetableData.slice(2).forEach((row, rowIndex) => {
      const programCell = row[0];
      if (!programCell) return;

      // Expand program codes with trailing year
      const programCodes = expandPrograms(programCell);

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
            programLevelCodes: programCodes, // now each program has the year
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
  const xlsx = require("xlsx"); // Make sure you have 'xlsx' installed
  const workbook = xlsx.read(fileBuffer, { type: "buffer" });
  const sheetName = workbook.SheetNames[0]; // Assuming data is on the first sheet
  const sheet = workbook.Sheets[sheetName];

  // Convert sheet to an array of arrays, using null for empty cells
  const data = xlsx.utils.sheet_to_json(sheet, { header: 1, defval: null });

  const schedules = [];
  let currentDay = null;
  let currentYear = null;
  let headerRow = null;
  
  // Use lowercase keys to match our new case-insensitive approach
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
    throw new Error("Error: Timetable header row ('DAY', 'YEAR') not found.");
  }

  // Now, iterate through all rows to extract schedule data
  for (const row of data) {
    if (!row || row.length < 2) continue; // Skip empty or invalid rows

    const potentialYear = row[1] ? parseInt(String(row[1]).trim(), 10) : null;
    const normalizedDay = String(row[0] || "").trim().toLowerCase(); // e.g., "THU" -> "thu"

    // 1. Check if the normalized day exists as a key in our dayMapper (case-insensitive)
    if (dayMapper[normalizedDay]) {
      currentDay = normalizedDay; // Store the lowercase version, e.g., "thu"
      currentYear = null;      // Reset the year context for the new day
    }

    // 2. If a new year is found, update the current year.
    if (potentialYear && !isNaN(potentialYear)) {
      currentYear = potentialYear;
    }

    // 3. Only proceed if we have both a valid day and a valid year.
    if (!currentDay || !currentYear) {
      continue;
    }

    const processedCols = new Set();
    // Iterate through columns corresponding to time slots (starting from index 2)
    for (let col = 2; col < headerRow.length; col++) {
      if (
        processedCols.has(col) ||
        !headerRow[col] ||
        String(headerRow[col]).trim().toLowerCase() === "break"
      ) {
        continue;
      }

      const cellContent = row[col] ? String(row[col]).trim() : null;
      if (!cellContent) continue;

      const parsedData = parseCell(cellContent, currentYear);
      if (!parsedData) continue;

      // Find how many columns this class spans
      let endCol = col;
      while (
        endCol + 1 < row.length &&
        row[endCol + 1] === cellContent
      ) {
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
        day: dayMapper[currentDay], // Directly use the mapped value
      });

      // Mark the spanned columns as processed to avoid duplicates
      for (let i = col; i <= endCol; i++) {
        processedCols.add(i);
      }
    }
  }

  return schedules;
};