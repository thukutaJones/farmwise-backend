const mongoose = require("mongoose");
const Program = require("../models/program.model");
const Institution = require("../models/institution.model");
require("dotenv").config();


const programs = [
  {
    name: "Bachelor of Science in Agricultural Economics",
    levels: [
      {
        codes: ["BAAE-1"],
        name: "Year 1",
      },
      {
        codes: ["BAAE-2"],
        name: "Year 2",
      },
      {
        codes: ["BAAE-3"],
        name: "Year 3",
      },
      {
        codes: ["BAAE-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Science in Agribusiness Management",
    levels: [
      {
        codes: ["BABM-1"],
        name: "Year 1",
      },
      {
        codes: ["BABM-2"],
        name: "Year 2",
      },
      {
        codes: ["BABM-3"],
        name: "Year 3",
      },
      {
        codes: ["BABM-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Development Economics",
    levels: [
      {
        codes: ["BDEC-2"],
        name: "Year 2",
      },
      {
        codes: ["BADE-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Science in Agricultural Engineering",
    levels: [
      {
        codes: ["BAGE-1"],
        name: "Year 1",
      },
      {
        codes: ["BAGE-2"],
        name: "Year 2",
      },
      {
        codes: ["BAGE-3"],
        name: "Year 3",
      },
      {
        codes: ["BAGE-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Science in Agriculture",
    levels: [
      {
        codes: ["BAGR-1"],
        name: "Year 1",
      },
      {
        codes: ["BAGR-2"],
        name: "Year 2",
      },
      {
        codes: ["BAGR-3"],
        name: "Year 3",
      },
      {
        codes: ["BAGR-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Science in Animal Science",
    levels: [
      {
        codes: ["BANS-1"],
        name: "Year 1",
      },
      {
        codes: ["BANS-2"],
        name: "Year 2",
      },
      {
        codes: ["BANS-3"],
        name: "Year 3",
      },
      {
        codes: ["BANS-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Science in Aquaculture and Fisheries Science",
    levels: [
      {
        codes: ["BAQF-1"],
        name: "Year 1",
      },
      {
        codes: ["BAQF-2"],
        name: "Year 2",
      },
      {
        codes: ["BAQF-3"],
        name: "Year 3",
      },
      {
        codes: ["BAQF-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Science in Biostatistics",
    levels: [
      {
        codes: ["BBST-1"],
        name: "Year 1",
      },
      {
        codes: ["BBST-2"],
        name: "Year 2",
      },
      {
        codes: ["BBST-3"],
        name: "Year 3",
      },
      {
        codes: ["BBST-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Science in Biotechnology",
    levels: [
      {
        codes: ["BBTC-1"],
        name: "Year 1",
      },
      {
        codes: ["BBTC-2"],
        name: "Year 2",
      },
      {
        codes: ["BBTC-3"],
        name: "Year 3",
      },
      {
        codes: ["BBTC-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Science in Communication and Journalism",
    levels: [
      {
        codes: ["BCOJ-1"],
        name: "Year 1",
      },
      {
        codes: ["BCOJ-2"],
        name: "Year 2",
      },
      {
        codes: ["BCOJ-3"],
        name: "Year 3",
      },
      {
        codes: ["BCOJ-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Science in Crop Science",
    levels: [
      {
        codes: ["BCRS-1"],
        name: "Year 1",
      },
      {
        codes: ["BCRS-2"],
        name: "Year 2",
      },
      {
        codes: ["BCRS-3"],
        name: "Year 3",
      },
      {
        codes: ["BCRS-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Education Sciences",
    levels: [
      {
        codes: ["BEDS-1"],
        name: "Year 1",
      },
      {
        codes: ["BEDS-2"],
        name: "Year 2",
      },
    ],
  },
  {
    name: "Bachelor of Science Education (AGR-BIO)",
    levels: [
      {
        codes: ["BEDSA-2"],
        name: "Year 2",
      },
      {
        codes: ["BEDSA-3"],
        name: "Year 3",
      },
      {
        codes: ["BEDSA-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Science Education (PHY-MAT)",
    levels: [
      {
        codes: ["BEDSB-2"],
        name: "Year 2",
      },
      {
        codes: ["BEDSB-3"],
        name: "Year 3",
      },
      {
        codes: ["BEDSB-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Science in Environmental Engineering (Honors)",
    levels: [
      {
        codes: ["BEEN-1"],
        name: "Year 1",
      },
      {
        codes: ["BEEN-2"],
        name: "Year 2",
      },
      {
        codes: ["BEEN-3"],
        name: "Year 3",
      },
      {
        codes: ["BEEN-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Science in Environmental Science",
    levels: [
      {
        codes: ["BENV-1"],
        name: "Year 1",
      },
      {
        codes: ["BENV-2"],
        name: "Year 2",
      },
      {
        codes: ["BENV-3"],
        name: "Year 3",
      },
      {
        codes: ["BENV-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Science in Agricultural Extension",
    levels: [
      {
        codes: ["BEXT-1"],
        name: "Year 1",
      },
      {
        codes: ["BEXT-2"],
        name: "Year 2",
      },
      {
        codes: ["BEXT-3"],
        name: "Year 3",
      },
    ],
  },
  {
    name: "Bachelor of Science in Forestry",
    levels: [
      {
        codes: ["BFOR-1"],
        name: "Year 1",
      },
      {
        codes: ["BFOR-2"],
        name: "Year 2",
      },
      {
        codes: ["BFOR-3"],
        name: "Year 3",
      },
      {
        codes: ["BFOR-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Science in Food Science and Technology",
    levels: [
      {
        codes: ["BFST-1"],
        name: "Year 1",
      },
      {
        codes: ["BFST-2"],
        name: "Year 2",
      },
      {
        codes: ["BFST-3"],
        name: "Year 3",
      },
      {
        codes: ["BFST-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Science in Gender and Development",
    levels: [
      {
        codes: ["BGED-1"],
        name: "Year 1",
      },
      {
        codes: ["BGED-2"],
        name: "Year 2",
      },
      {
        codes: ["BGED-3"],
        name: "Year 3",
      },
      {
        codes: ["BGED-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Science in Horticultural Science and Landscape Design",
    levels: [
      {
        codes: ["BHLD-1"],
        name: "Year 1",
      },
      {
        codes: ["BHLD-2"],
        name: "Year 2",
      },
      {
        codes: ["BHLD-3"],
        name: "Year 3",
      },
      {
        codes: ["BHLD-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Science in Human Sciences and Community Services",
    levels: [
      {
        codes: ["BHSC-1"],
        name: "Year 1",
      },
      {
        codes: ["BHSC-2"],
        name: "Year 2",
      },
      {
        codes: ["BHSC-3"],
        name: "Year 3",
      },
      {
        codes: ["BHSC-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Science in Irrigation Engineering",
    levels: [
      {
        codes: ["BIRE-1"],
        name: "Year 1",
      },
      {
        codes: ["BIRE-2"],
        name: "Year 2",
      },
      {
        codes: ["BIRE-3"],
        name: "Year 3",
      },
      {
        codes: ["BIRE-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Science in Nutrition and Food Science",
    levels: [
      {
        codes: ["BNFS-1"],
        name: "Year 1",
      },
      {
        codes: ["BNFS-2"],
        name: "Year 2",
      },
      {
        codes: ["BNFS-3"],
        name: "Year 3",
      },
      {
        codes: ["BNFS-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Science in Natural Resources Management",
    levels: [
      {
        codes: ["BNRM-1"],
        name: "Year 1",
      },
      {
        codes: ["BNRM-2"],
        name: "Year 2",
      },
      {
        codes: ["BNRM-3"],
        name: "Year 3",
      },
      {
        codes: ["BNRM-4"],
        name: "Year 4",
      },
    ],
  },
  {
    name: "Bachelor of Science in Soil Science",
    levels: [
      {
        codes: ["BSSC-2"],
        name: "Year 2",
      },
    ],
  },
  {
    name: "Bachelor of Science in Seed Systems",
    levels: [
      {
        codes: ["BSSY-2"],
        name: "Year 2",
      },
    ],
  },
  {
    name: "Bachelor of Veterinary Medicine",
    levels: [
      {
        codes: ["BVET-1"],
        name: "Year 1",
      },
      {
        codes: ["BVET-2"],
        name: "Year 2",
      },
    ],
  },
  {
    name: "Diploma in Dairy Science and Technology",
    levels: [
      {
        codes: ["DDSC-1"],
        name: "Year 1",
      },
      {
        codes: ["DDSC-2"],
        name: "Year 2",
      },
      {
        codes: ["DDSC-3"],
        name: "Year 3",
      },
    ],
  },
  {
    name: "Foundation in Veterinary Medicine",
    levels: [
      {
        codes: ["FVET-1"],
        name: "Year 1",
      },
    ],
  },
  {
    name: "Master of Science in Agricultural and Applied Economics",
    levels: [
      {
        codes: ["MAAE-1"],
        name: "Year 1",
      },
    ],
  },
  {
    name: "Master of Science in Horticulture",
    levels: [
      {
        codes: ["MHOR-2"],
        name: "Year 2",
      },
    ],
  },
]

const seedPrograms = async () => {
  try {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL not set");

    await mongoose.connect(process.env.DATABASE_URL);

    console.log("MongoDB connected");

    // Example: Fetch a specific institution to associate programs with
    const institution = await Institution.findOne({ code: "LUANAR" });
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
