const mongoose = require("mongoose");
const Program = require("../models/program.model");
const Institution = require("../models/institution.model");
require("dotenv").config();

const programs = [
  {
    name: "BAC",
    levels: [
      { codes: ["BAC-1"], name: "Level One" },
      { codes: ["BAC-2", "BAC-2W"], name: "Level Two" },
      { codes: ["BAC-3", "BAC-3W"], name: "Level Three" },
      { codes: ["BAC-4", "BAC-4W"], name: "Level Four" }
    ]
  },
  {
    name: "BAE",
    levels: [
      { codes: ["BAE-1"], name: "Level One" },
      { codes: ["BAE-2"], name: "Level Two" },
      { codes: ["BAE-3"], name: "Level Three" },
      { codes: ["BAE-5"], name: "Level Five" }
    ]
  },
  {
    name: "BAF",
    levels: [
      { codes: ["BAF-1"], name: "Level One" },
      { codes: ["BAF-2"], name: "Level Two" },
      { codes: ["BAF-3"], name: "Level Three" },
      { codes: ["BAF-4", "BAF-4W"], name: "Level Four" }
    ]
  },
  {
    name: "BAJ",
    levels: [
      { codes: ["BAJ-1"], name: "Level One" },
      { codes: ["BAJ-2", "BAJ-2W"], name: "Level Two" },
      { codes: ["BAJ-4"], name: "Level Four" }
    ]
  },
  {
    name: "BAM",
    levels: [
      { codes: ["BAM-1"], name: "Level One" },
      { codes: ["BAM-2"], name: "Level Two" },
      { codes: ["BAM-3"], name: "Level Three" },
      { codes: ["BAM-4"], name: "Level Four" }
    ]
  },
  {
    name: "BARC",
    levels: [{ codes: ["BARC-7"], name: "Level Seven" }]
  },
  {
    name: "BAS",
    levels: [
      { codes: ["BAS-1"], name: "Level One" },
      { codes: ["BAS-2"], name: "Level Two" },
      { codes: ["BAS-3"], name: "Level Three" },
      { codes: ["BAS-4"], name: "Level Four" }
    ]
  },
  {
    name: "BAU",
    levels: [
      { codes: ["BAU-1"], name: "Level One" },
      { codes: ["BAU-2"], name: "Level Two" },
      { codes: ["BAU-3"], name: "Level Three" },
      { codes: ["BAU-4"], name: "Level Four" }
    ]
  },
  {
    name: "BBA",
    levels: [
      { codes: ["BBA-1"], name: "Level One" },
      { codes: ["BBA-2", "BBA-2W"], name: "Level Two" },
      { codes: ["BBA-3", "BBA-3W"], name: "Level Three" },
      { codes: ["BBA-4", "BBA-4W"], name: "Level Four" }
    ]
  },
  {
    name: "BBC",
    levels: [
      { codes: ["BBC-1"], name: "Level One" },
      { codes: ["BBC-2", "BBC-2W"], name: "Level Two" },
      { codes: ["BBC-3", "BBC-3W"], name: "Level Three" },
      { codes: ["BBC-4", "BBC-4W"], name: "Level Four" }
    ]
  },
  {
    name: "BCME",
    levels: [
      { codes: ["BCME-2"], name: "Level Two" },
      { codes: ["BCME-3"], name: "Level Three" },
      { codes: ["BCME-4"], name: "Level Four" }
    ]
  },
  {
    name: "BCTA",
    levels: [
      { codes: ["BCTA-1"], name: "Level One" },
      { codes: ["BCTA-2"], name: "Level Two" }
    ]
  },
  {
    name: "BCTM",
    levels: [
      { codes: ["BCTM-1"], name: "Level One" },
      { codes: ["BCTM-2"], name: "Level Two" },
      { codes: ["BCTM-3"], name: "Level Three" },
      { codes: ["BCTM-4"], name: "Level Four" }
    ]
  },
  {
    name: "BECE",
    levels: [
      { codes: ["BECE-1"], name: "Level One" },
      { codes: ["BECE-2"], name: "Level Two" },
      { codes: ["BECE-3"], name: "Level Three" },
      { codes: ["BECE-5"], name: "Level Five" }
    ]
  },
  {
    name: "BEE",
    levels: [
      { codes: ["BEE-1"], name: "Level One" },
      { codes: ["BEE-2"], name: "Level Two" },
      { codes: ["BEE-3"], name: "Level Three" },
      { codes: ["BEE-5"], name: "Level Five" }
    ]
  },
  {
    name: "BEEE",
    levels: [
      { codes: ["BEEE-1"], name: "Level One" },
      { codes: ["BEEE-2", "BEEE-2E"], name: "Level Two" },
      { codes: ["BEEE-5", "BEEE-5E"], name: "Level Five" }
    ]
  },
  {
    name: "BEMT",
    levels: [
      { codes: ["BEMT-1"], name: "Level One" },
      { codes: ["BEMT-2"], name: "Level Two" },
      { codes: ["BEMT-3"], name: "Level Three" },
      { codes: ["BEMT-4"], name: "Level Four" }
    ]
  },
  {
    name: "BETE",
    levels: [
      { codes: ["BETE-1"], name: "Level One" },
      { codes: ["BETE-2"], name: "Level Two" },
      { codes: ["BETE-3"], name: "Level Three" },
      { codes: ["BETE-5"], name: "Level Five" }
    ]
  },
  {
    name: "BFST",
    levels: [
      { codes: ["BFST-1"], name: "Level One" },
      { codes: ["BFST-2"], name: "Level Two" },
      { codes: ["BFST-3"], name: "Level Three" },
      { codes: ["BFST-4"], name: "Level Four" }
    ]
  },
  {
    name: "BGEN",
    levels: [
      { codes: ["BGEN-1"], name: "Level One" },
      { codes: ["BGEN-2"], name: "Level Two" },
      { codes: ["BGEN-3"], name: "Level Three" },
      { codes: ["BGEN-5"], name: "Level Five" }
    ]
  },
  {
    name: "BIE",
    levels: [
      { codes: ["BIE-1"], name: "Level One" },
      { codes: ["BIE-2"], name: "Level Two" },
      { codes: ["BIE-3"], name: "Level Three" },
      { codes: ["BIE-5"], name: "Level Five" }
    ]
  },
  {
    name: "BIEP",
    levels: [
      { codes: ["BIEP-1"], name: "Level One" },
      { codes: ["BIEP-2"], name: "Level Two" },
      { codes: ["BIEP-3"], name: "Level Three" },
      { codes: ["BIEP-4"], name: "Level Four" }
    ]
  },
  {
    name: "BILT",
    levels: [
      { codes: ["BILT-1"], name: "Level One" },
      { codes: ["BILT-2"], name: "Level Two" },
      { codes: ["BILT-3", "BILT-3W"], name: "Level Three" },
      { codes: ["BILT-4", "BILT-4W"], name: "Level Four" }
    ]
  },
  {
    name: "BIRM",
    levels: [{ codes: ["BIRM-3W"], name: "Level Three" }]
  },
  {
    name: "BIS",
    levels: [
      { codes: ["BIS-1"], name: "Level One" },
      { codes: ["BIS-2", "BIS-2W"], name: "Level Two" },
      { codes: ["BIS-3", "BIS-3W"], name: "Level Three" },
      { codes: ["BIS-4"], name: "Level Four" }
    ]
  },
  {
    name: "BIT",
    levels: [
      { codes: ["BIT-1"], name: "Level One" },
      { codes: ["BIT-2", "BIT-2W"], name: "Level Two" },
      { codes: ["BIT-3", "BIT-3W"], name: "Level Three" },
      { codes: ["BIT-4"], name: "Level Four" }
    ]
  },
  {
    name: "BLE",
    levels: [
      { codes: ["BLE-1"], name: "Level One" },
      { codes: ["BLE-2"], name: "Level Two" },
      { codes: ["BLE-4"], name: "Level Four" },
      { codes: ["BLE-5"], name: "Level Five" }
    ]
  },
  {
    name: "BLS",
    levels: [
      { codes: ["BLS-1"], name: "Level One" },
      { codes: ["BLS-2"], name: "Level Two" },
      { codes: ["BLS-3"], name: "Level Three" },
      { codes: ["BLS-4"], name: "Level Four" },
      { codes: ["BLS-5"], name: "Level Five" }
    ]
  },
  {
    name: "BME",
    levels: [
      { codes: ["BME-1"], name: "Level One" },
      { codes: ["BME-2"], name: "Level Two" },
      { codes: ["BME-3"], name: "Level Three" },
      { codes: ["BME-5"], name: "Level Five" }
    ]
  },
  {
    name: "BMEN",
    levels: [
      { codes: ["BMEN-1"], name: "Level One" },
      { codes: ["BMEN-2"], name: "Level Two" },
      { codes: ["BMEN-3"], name: "Level Three" },
      { codes: ["BMEN-5"], name: "Level Five" }
    ]
  },
  {
    name: "BMMP",
    levels: [
      { codes: ["BMMP-1"], name: "Level One" },
      { codes: ["BMMP-2"], name: "Level Two" },
      { codes: ["BMMP-3"], name: "Level Three" },
      { codes: ["BMMP-5"], name: "Level Five" }
    ]
  },
  {
    name: "BOSH",
    levels: [
      { codes: ["BOSH-1"], name: "Level One" },
      { codes: ["BOSH-2"], name: "Level Two" }
    ]
  },
  {
    name: "BPLM",
    levels: [{ codes: ["BPLM-4W"], name: "Level Four" }]
  },
  {
    name: "BPP",
    levels: [
      { codes: ["BPP-2"], name: "Level Two" },
      { codes: ["BPP-3"], name: "Level Three" },
      { codes: ["BPP-4"], name: "Level Four" },
      { codes: ["BPP-5"], name: "Level Five" }
    ]
  },
  {
    name: "BPSCM",
    levels: [
      { codes: ["BPSCM-1"], name: "Level One" },
      { codes: ["BPSCM-2", "BPSCM-2W"], name: "Level Two" },
      { codes: ["BPSCM-3W"], name: "Level Three" }
    ]
  },
  {
    name: "BQS",
    levels: [
      { codes: ["BQS-1"], name: "Level One" },
      { codes: ["BQS-2"], name: "Level Two" },
      { codes: ["BQS-4"], name: "Level Four" },
      { codes: ["BQS-5"], name: "Level Five" }
    ]
  },
  {
    name: "BSBCC",
    levels: [{ codes: ["BSBCC-1"], name: "Level One" }]
  },
  {
    name: "BTECH-ELT",
    levels: [
      { codes: ["BTECH-ELT-1"], name: "Level One" },
      { codes: ["BTECH-ELT-2"], name: "Level Two" },
      { codes: ["BTECH-ELT-4"], name: "Level Four" }
    ]
  },
  {
    name: "BTECH-MET",
    levels: [
      { codes: ["BTECH-MET-1"], name: "Level One" },
      { codes: ["BTECH-MET-2"], name: "Level Two" },
      { codes: ["BTECH-MET-4"], name: "Level Four" }
    ]
  },
  {
    name: "BTECH-MVT",
    levels: [{ codes: ["BTECH-MVT-2"], name: "Level Two" }]
  },
  {
    name: "BTECH-WDT",
    levels: [
      { codes: ["BTECH-WDT-1"], name: "Level One" },
      { codes: ["BTECH-WDT-2"], name: "Level Two" },
      { codes: ["BTECH-WDT-4"], name: "Level Four" }
    ]
  },
  {
    name: "BTECH-WET",
    levels: [
      { codes: ["BTECH-WET-1"], name: "Level One" },
      { codes: ["BTECH-WET-2"], name: "Level Two" }
    ]
  },
  {
    name: "BURP",
    levels: [{ codes: ["BURP-1"], name: "Level One" }]
  },
  {
    name: "DAE",
    levels: [
      { codes: ["DAE-1"], name: "Level One" },
      { codes: ["DAE-3"], name: "Level Three" }
    ]
  },
  {
    name: "DAJ",
    levels: [{ codes: ["DAJ-3"], name: "Level Three" }]
  },
  {
    name: "DCE",
    levels: [
      { codes: ["DCE-1"], name: "Level One" },
      { codes: ["DCE-2"], name: "Level Two" },
      { codes: ["DCE-3"], name: "Level Three" }
    ]
  },
  {
    name: "DCM",
    levels: [{ codes: ["DCM-1"], name: "Level One" }]
  },
  {
    name: "DCT",
    levels: [{ codes: ["DCT-3"], name: "Level Three" }]
  },
  {
    name: "DILT",
    levels: [
      { codes: ["DILT-1"], name: "Level One" },
      { codes: ["DILT-2"], name: "Level Two" },
      { codes: ["DILT-3"], name: "Level Three" }
    ]
  },
  {
    name: "DME",
    levels: [
      { codes: ["DME-1"], name: "Level One" },
      { codes: ["DME-3"], name: "Level Three" }
    ]
  },
  {
    name: "DOSH",
    levels: [
      { codes: ["DOSH-1"], name: "Level One" },
      { codes: ["DOSH-3"], name: "Level Three" }
    ]
  },
  {
    name: "DQS",
    levels: [{ codes: ["DQS-1"], name: "Level One" }]
  },
  {
    name: "EBCS",
    levels: [
      { codes: ["EBCS-1"], name: "Level One" },
      { codes: ["EBCS-2"], name: "Level Two" }
    ]
  },
  {
    name: "EBS",
    levels: [{ codes: ["EBS-4"], name: "Level Four" }]
  },
  {
    name: "EH",
    levels: [
      { codes: ["EH-1"], name: "Level One" },
      { codes: ["EH-2"], name: "Level Two" },
      { codes: ["EH-3"], name: "Level Three" },
      { codes: ["EH-4"], name: "Level Four" }
    ]
  },
  {
    name: "EXTENDED",
    levels: [{ codes: ["EXTENDED"], name: "N/A" }]
  },
  {
    name: "LLB",
    levels: [
      { codes: ["LLB-1B"], name: "Level One" },
      { codes: ["LLB-2A"], name: "Level Two" }
    ]
  },
  {
    name: "MSE",
    levels: [
      { codes: ["MSE-1"], name: "Level One" },
      { codes: ["MSE-2"], name: "Level Two" },
      { codes: ["MSE-3MC", "MSE-3MS", "MSE-3SC"], name: "Level Three" },
      { codes: ["MSE-4MC", "MSE-4MS", "MSE-4SC"], name: "Level Four" }
    ]
  },
  {
    name: "MSEMC",
    levels: [{ codes: ["MSEMC-1"], name: "Level One" }]
  },
  {
    name: "MSEMS",
    levels: [{ codes: ["MSEMS-1"], name: "Level One" }]
  },
  {
    name: "MSESC",
    levels: [{ codes: ["MSESC-1"], name: "Level One" }]
  },
  {
    name: "TED",
    levels: [
      { codes: ["TED-1"], name: "Level One" },
      { codes: ["TED-2"], name: "Level Two" },
      { codes: ["TED-4"], name: "Level Four" }
    ]
  }
]

const seedPrograms = async () => {
  try {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL not set");

    await mongoose.connect(process.env.DATABASE_URL);

    console.log("MongoDB connected");

    // Example: Fetch a specific institution to associate programs with
    const institution = await Institution.findOne({ code: "MUBAS" });
    if (!institution) throw new Error("Institution not found");

    // Optional: delete existing programs for this institution
    await Program.deleteMany({ institution: institution._id });

    // Attach institutionId to each program
    const programsWithInstitution = programs.map((p) => ({
      ...p,
      institution: institution._id,
    }));

    await Program.insertMany(programsWithInstitution);

    console.log("Programs seeded successfully!");
    process.exit();
  } catch (error) {
    console.error("Error seeding programs:", error);
    process.exit(1);
  }
};

seedPrograms();
