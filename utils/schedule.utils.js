const xlsx = require("xlsx");

exports.extractSchedules = (fileBuffer, institutionId) => {
  const workbook = xlsx.read(fileBuffer, { type: "buffer" });
  const sheetNames = workbook.SheetNames;

  const schedules = [];

  sheetNames.forEach((sheetName) => {
    const sheet = workbook.Sheets[sheetName];
    const timetableData = xlsx.utils.sheet_to_json(sheet, { header: 1 });

    if (timetableData.length < 2) return;

    const day = timetableData[0][0] || sheetName;      // First row, first cell
    const timeSlots = timetableData[1].slice(1);      // Second row = times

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

        if (currentCourse === course && currentLocation === location && course) {
          // Extend the end time for consecutive slots of the same course
          const endTime = timeSlots[colIndex + 1] || time;
          schedules[schedules.length - 1].time = `${startTime}-${endTime}`;
        } else if (course) {
          startTime = time;
          const endTime = timeSlots[colIndex + 1] || time;

          schedules.push({
            institution: institutionId,
            programLevelCodes: programCodes,    // <-- now an array of codes
            course,
            classRoom: location || "TBD",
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
