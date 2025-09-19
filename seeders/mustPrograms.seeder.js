const mongoose = require("mongoose");
const Program = require("../models/program.model");
const Institution = require("../models/institution.model");
require("dotenv").config();

const programs = [
  {
    name: "Archiving and Records Management",
    levels: [
      {
        codes: ["ar1"],
        name: "Level One",
      },
      {
        codes: ["ar2"],
        name: "Level Two",
      },
    ],
  },
  {
    name: "Bio-Medical Engineering",
    levels: [
      {
        codes: ["b1"],
        name: "Level One",
      },
      {
        codes: ["b2"],
        name: "Level Two",
      },
      {
        codes: ["b3"],
        name: "Level Three",
      },
      {
        codes: ["b4"],
        name: "Level Four",
      },
      {
        codes: ["b5"],
        name: "Level Five",
      },
    ],
  },
  {
    name: "Bachelor of Business Information Technology",
    levels: [
      {
        codes: ["bt1"],
        name: "Level One",
      },
      {
        codes: ["bt2"],
        name: "Level Two",
      },
      {
        codes: ["bt3"],
        name: "Level Three",
      },
      {
        codes: ["bt4"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "Chemical Engineering",
    levels: [
      {
        codes: ["c1"],
        name: "Level One",
      },
      {
        codes: ["c2"],
        name: "Level Two",
      },
      {
        codes: ["c3"],
        name: "Level Three",
      },
      {
        codes: ["c4"],
        name: "Level Four",
      },
      {
        codes: ["c5"],
        name: "Level Five",
      },
    ],
  },
  {
    name: "Cultural Economy",
    levels: [
      {
        codes: ["ce1"],
        name: "Level One",
      },
      {
        codes: ["cec2", "ce2"],
        name: "Level Two",
      },
      {
        codes: ["ce3"],
        name: "Level Three",
      },
      {
        codes: ["ce4"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "Computer Systems and Security",
    levels: [
      {
        codes: ["cs1"],
        name: "Level One",
      },
      {
        codes: ["cs2"],
        name: "Level Two",
      },
      {
        codes: ["cs3"],
        name: "Level Three",
      },
      {
        codes: ["cs4"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "Disaster Risk Management",
    levels: [
      {
        codes: ["d1"],
        name: "Level One",
      },
      {
        codes: ["d2"],
        name: "Level Two",
      },
      {
        codes: ["d4"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "Medical Imaging",
    levels: [
      {
        codes: ["dg2"],
        name: "Level Two",
      },
      {
        codes: ["dgi3", "dg3"],
        name: "Level Three",
      },
    ],
  },
  {
    name: "Medical Imaging Radiology",
    levels: [
      {
        codes: ["dg(r)2"],
        name: "Level Two",
      },
      {
        codes: ["dg(r)3"],
        name: "Level Three",
      },
      {
        codes: ["dg(r)4"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "Medical Imaging Ultrasound",
    levels: [
      {
        codes: ["dg(u)2"],
        name: "Level Two",
      },
      {
        codes: ["dg(u)3"],
        name: "Level Three",
      },
    ],
  },
  {
    name: "Earth Science",
    levels: [
      {
        codes: ["e1"],
        name: "Level One",
      },
      {
        codes: ["e2"],
        name: "Level Two",
      },
      {
        codes: ["e3"],
        name: "Level Three",
      },
    ],
  },
  {
    name: "Science Education",
    levels: [
      {
        codes: ["ed1"],
        name: "Level One",
      },
      {
        codes: ["ed2"],
        name: "Level Two",
      },
      {
        codes: ["ed3"],
        name: "Level Three",
      },
      {
        codes: ["ed4"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "Food Science",
    levels: [
      {
        codes: ["fs1"],
        name: "Level One",
      },
      {
        codes: ["fs2"],
        name: "Level Two",
      },
      {
        codes: ["fs4"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "Geoinformation",
    levels: [
      {
        codes: ["g1"],
        name: "Level One",
      },
      {
        codes: ["g2"],
        name: "Level Two",
      },
      {
        codes: ["g3"],
        name: "Level Three",
      },
    ],
  },
  {
    name: "Indigenous Knowledge Systems",
    levels: [
      {
        codes: ["i1"],
        name: "Level One",
      },
      {
        codes: ["i2"],
        name: "Level Two",
      },
      {
        codes: ["i3"],
        name: "Level Three",
      },
      {
        codes: ["i4"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "Immunology",
    levels: [
      {
        codes: ["im1"],
        name: "Level One",
      },
      {
        codes: ["im2"],
        name: "Level Two",
      },
      {
        codes: ["im3"],
        name: "Level Three",
      },
      {
        codes: ["im4"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "Language and Culture",
    levels: [
      {
        codes: ["lc1"],
        name: "Level One",
      },
      {
        codes: ["lc2"],
        name: "Level Two",
      },
      {
        codes: ["lc3"],
        name: "Level Three",
      },
      {
        codes: ["lc4"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "Medical Microbiology",
    levels: [
      {
        codes: ["mb1"],
        name: "Level One",
      },
      {
        codes: ["mb2"],
        name: "Level Two",
      },
      {
        codes: ["mb3"],
        name: "Level Three",
      },
      {
        codes: ["mb4"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "Meteorology and Climate Science",
    levels: [
      {
        codes: ["mc1"],
        name: "Level One",
      },
      {
        codes: ["mc2"],
        name: "Level Two",
      },
      {
        codes: ["mc3"],
        name: "Level Three",
      },
    ],
  },
  {
    name: "Manufacturing Engineering",
    levels: [
      {
        codes: ["me1"],
        name: "Level One",
      },
      {
        codes: ["me2"],
        name: "Level Two",
      },
      {
        codes: ["me3"],
        name: "Level Three",
      },
      {
        codes: ["me4"],
        name: "Level Four",
      },
      {
        codes: ["me5"],
        name: "Level Five",
      },
    ],
  },
  {
    name: "Mathematical Sciences",
    levels: [
      {
        codes: ["ms1"],
        name: "Level One",
      },
      {
        codes: ["ms2"],
        name: "Level Two",
      },
      {
        codes: ["ms3"],
        name: "Level Three",
      },
      {
        codes: ["ms4"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "Metallurgy",
    levels: [
      {
        codes: ["mt1"],
        name: "Level One",
      },
      {
        codes: ["mt2"],
        name: "Level Two",
      },
      {
        codes: ["mt3"],
        name: "Level Three",
      },
      {
        codes: ["mt4"],
        name: "Level Four",
      },
      {
        codes: ["mt5"],
        name: "Level Five",
      },
    ],
  },
  {
    name: "Musicology",
    levels: [
      {
        codes: ["mu1"],
        name: "Level One",
      },
      {
        codes: ["mu2"],
        name: "Level Two",
      },
      {
        codes: ["mu3"],
        name: "Level Three",
      },
      {
        codes: ["mu4"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "Petroleum Geoscience",
    levels: [
      {
        codes: ["pg1"],
        name: "Level One",
      },
      {
        codes: ["pg2"],
        name: "Level Two",
      },
      {
        codes: ["pg3"],
        name: "Level Three",
      },
      {
        codes: ["pg4"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "Sustainable Energy Systems",
    levels: [
      {
        codes: ["ses2"],
        name: "Level Two",
      },
      {
        codes: ["ses3"],
        name: "Level Three",
      },
      {
        codes: ["ses4"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "Sports Science",
    levels: [
      {
        codes: ["ss1"],
        name: "Level One",
      },
      {
        codes: ["ss2"],
        name: "Level Two",
      },
      {
        codes: ["ss3"],
        name: "Level Three",
      },
      {
        codes: ["ss4"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "Textile Engineering",
    levels: [
      {
        codes: ["tx1"],
        name: "Level One",
      },
      {
        codes: ["tx2"],
        name: "Level Two",
      },
      {
        codes: ["tx3"],
        name: "Level Three",
      },
      {
        codes: ["tx4"],
        name: "Level Four",
      },
      {
        codes: ["tx5"],
        name: "Level Five",
      },
    ],
  },
  {
    name: "Water Quality and Management",
    levels: [
      {
        codes: ["w1"],
        name: "Level One",
      },
      {
        codes: ["w2"],
        name: "Level Two",
      },
      {
        codes: ["w4"],
        name: "Level Four",
      },
    ],
  },
];

const seedPrograms = async () => {
  try {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL not set");

    await mongoose.connect(process.env.DATABASE_URL);

    console.log("MongoDB connected");

    // Example: Fetch a specific institution to associate programs with
    const institution = await Institution.findOne({ code: "MUST" });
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
