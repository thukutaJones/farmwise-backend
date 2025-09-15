
const mongoose = require("mongoose");
const Program = require("../models/program.model"); // adjust path
const Institution = require("../models/institution.model"); // adjust path
require("dotenv").config();

const programs = [
  {
    name: "BIOMEDICAL SCIENCES",
    levels: [
      {
        codes: ["BSBS11", "BSBS12"],
        name: "Lavel One",
      },
      {
        codes: ["BSBS23", "BSBS24"],
        name: "Level Two",
      },
      {
        codes: ["BSBS35", "BSBS36"],
        name: "Level Three",
      },
      {
        codes: ["BSBS47", "BSBS48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "NURSING AND MIDWIFERY",
    levels: [
      {
        codes: ["BSNM11", "BSNM12"],
        name: "Lavel One",
      },
      {
        codes: ["BSNM23", "BSNM24"],
        name: "Level Two",
      },
      {
        codes: ["BSNM35", "BSNM36"],
        name: "Level Three",
      },
      {
        codes: ["BSNM47", "BSNM48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "OPTOMETRY",
    levels: [
      {
        codes: ["BOPT11", "BOPT12"],
        name: "Lavel One",
      },
      {
        codes: ["BOPT23", "BOPT24"],
        name: "Level Two",
      },
      {
        codes: ["BOPT35", "BOPT36"],
        name: "Level Three",
      },
      {
        codes: ["BOPT47", "BOPT48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "COMMUNICATION STUDIE",
    levels: [
      {
        codes: ["BACS11", "BACS12"],
        name: "Lavel One",
      },
      {
        codes: ["BACS23", "BACS24"],
        name: "Level Two",
      },
      {
        codes: ["BACS35", "BACS36"],
        name: "Level Three",
      },
      {
        codes: ["BACS47", "BACS48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "DEVELOPMENT STUDIES",
    levels: [
      {
        codes: ["BDEV11", "BDEV12"],
        name: "Lavel One",
      },
      {
        codes: ["BDEV23", "BDEV24"],
        name: "Level Two",
      },
      {
        codes: ["BDEV35", "BDEV36"],
        name: "Level Three",
      },
      {
        codes: ["BDEV47", "BDEV48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "HISTORY AND HERITAGE STUDIES",
    levels: [
      {
        codes: ["BHHS11", "BHHS12"],
        name: "Lavel One",
      },
      {
        codes: ["BHHS23", "BHHS24"],
        name: "Level Two",
      },
      {
        codes: ["BHHS35", "BHHS36"],
        name: "Level Three",
      },
      {
        codes: ["BHHS47", "BHHS48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "INTERNATIONAL RELATIONS AND DIPLOMACY",
    levels: [
      {
        codes: ["BIRD11", "BIRD12"],
        name: "Lavel One",
      },
      {
        codes: ["BIRD23", "BIRD24"],
        name: "Level Two",
      },
      {
        codes: ["BIRD35", "BIRD36"],
        name: "Level Three",
      },
      {
        codes: ["BIRD47", "BIRD48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "POLITICS AND GOVERNANCE",
    levels: [
      {
        codes: ["BPOL11", "BPOL12"],
        name: "Lavel One",
      },
      {
        codes: ["BPOL23", "BPOL24"],
        name: "Level Two",
      },
      {
        codes: ["BPOL35", "BPOL36"],
        name: "Level Three",
      },
      {
        codes: ["BPOL47", "BPOL48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "LIBRARY AND INFORMATION SCIENCE",
    levels: [
      {
        codes: ["BLIS11", "BLIS12"],
        name: "Lavel One",
      },
      {
        codes: ["BLIS23", "BLIS24"],
        name: "Level Two",
      },
      {
        codes: ["BLIS35", "BLIS36"],
        name: "Level Three",
      },
      {
        codes: ["BLIS47", "BLIS48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "THEOLOGY AND RELIGIOUS STUDIES",
    levels: [
      {
        codes: ["BTRS11", "BTRS12"],
        name: "Lavel One",
      },
      {
        codes: ["BTRS23", "BTRS24"],
        name: "Level Two",
      },
      {
        codes: ["BTRS35", "BTRS36"],
        name: "Level Three",
      },
      {
        codes: ["BTRS47", "BTRS48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "EDUCATION (ARTS)",
    levels: [
      {
        codes: ["BEDA11", "BEDA12"],
        name: "Lavel One",
      },
      {
        codes: ["BEDA23", "BEDA24"],
        name: "Level Two",
      },
      {
        codes: ["BEDA35", "BEDA36"],
        name: "Level Three",
      },
      {
        codes: ["BEDA47", "BEDA48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "EDUCATION (LANGUAGES)",
    levels: [
      {
        codes: ["BEDL11", "BEDL12"],
        name: "Lavel One",
      },
      {
        codes: ["BEDL23", "BEDL24"],
        name: "Level Two",
      },
      {
        codes: ["BEDL35", "BEDL36"],
        name: "Level Three",
      },
      {
        codes: ["BEDL47", "BEDL48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "EDUCATION (SCIENCE)",
    levels: [
      {
        codes: ["BEDS11", "BEDS12"],
        name: "Lavel One",
      },
      {
        codes: ["BEDS23", "BEDS24"],
        name: "Level Two",
      },
      {
        codes: ["BEDS35", "BEDS36"],
        name: "Level Three",
      },
      {
        codes: ["BEDS47", "BEDS48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "FISHERIES AND AQUATIC SCIENCES",
    levels: [
      {
        codes: ["BSFS11", "BSFS12"],
        name: "Lavel One",
      },
      {
        codes: ["BSFS23", "BSFS24"],
        name: "Level Two",
      },
      {
        codes: ["BSFS35", "BSFS36"],
        name: "Level Three",
      },
      {
        codes: ["BSFS47", "BSFS48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "FORESTRY AND ENVIRONMENTAL MANAGEMENT",
    levels: [
      {
        codes: ["BSCF11", "BSCF12"],
        name: "Lavel One",
      },
      {
        codes: ["BSCF23", "BSCF24"],
        name: "Level Two",
      },
      {
        codes: ["BSCF35", "BSCF36"],
        name: "Level Three",
      },
      {
        codes: ["BSCF47", "BSCF48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "LAND MANAGEMENT (ESTATE MANAGEMENT)",
    levels: [
      {
        codes: ["BLME11", "BLME12"],
        name: "Lavel One",
      },
      {
        codes: ["BLME23", "BLME24"],
        name: "Level Two",
      },
      {
        codes: ["BLME35", "BLME36"],
        name: "Level Three",
      },
      {
        codes: ["BLME47", "BLME48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "LAND MANAGEMENT (PHYSICAL PLANNING)",
    levels: [
      {
        codes: ["BLMP11", "BLMP12"],
        name: "Lavel One",
      },
      {
        codes: ["BLMP23", "BLMP24"],
        name: "Level Two",
      },
      {
        codes: ["BLMP35", "BLMP36"],
        name: "Level Three",
      },
      {
        codes: ["BLMP47", "BLMP48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "TRANSFORMATIVE COMMUNITY DEVELOPMENT",
    levels: [
      {
        codes: ["BTCD11", "BTCD12"],
        name: "Lavel One",
      },
      {
        codes: ["BTCD23", "BTCD24"],
        name: "Level Two",
      },
      {
        codes: ["BTCD35", "BTCD36"],
        name: "Level Three",
      },
      {
        codes: ["BTCD47", "BTCD48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "VALUE CHAIN AGRICULTURE",
    levels: [
      {
        codes: ["BVCA11", "BVCA12"],
        name: "Lavel One",
      },
      {
        codes: ["BVCA23", "BVCA24"],
        name: "Level Two",
      },
      {
        codes: ["BVCA35", "BVCA36"],
        name: "Level Three",
      },
      {
        codes: ["BVCA47", "BVCA48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "WATER RESOURCES MANAGEMENT AND DEVELOPMENT",
    levels: [
      {
        codes: ["BSWR11", "BSWR12"],
        name: "Lavel One",
      },
      {
        codes: ["BSWR23", "BSWR24"],
        name: "Level Two",
      },
      {
        codes: ["BSWR35", "BSWR36"],
        name: "Level Three",
      },
      {
        codes: ["BSWR47", "BSWR48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "INFORMATION AND COMMUNICATION TECHNOLOGY",
    levels: [
      {
        codes: ["BICT11", "BICT12"],
        name: "Lavel One",
      },
      {
        codes: ["BICT23", "BICT24"],
        name: "Level Two",
      },
      {
        codes: ["BICT35", "BICT36"],
        name: "Level Three",
      },
      {
        codes: ["BICT47", "BICT48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "RENEWABLE ENERGY TECHNOLOGIES",
    levels: [
      {
        codes: ["BRESE11", "BRESE12"],
        name: "Lavel One",
      },
      {
        codes: ["BRET23", "BRET24"],
        name: "Level Two",
      },
      {
        codes: ["BRET35", "BRET36"],
        name: "Level Three",
      },
      {
        codes: ["BRET47", "BRET48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "CHEMISTRY",
    levels: [
      {
        codes: ["BSC CHEMISTRY11", "BSC CHEMISTRY12"],
        name: "Lavel One",
      },
      {
        codes: ["BSC CHEMISTRY23", "BSC CHEMISTRY24"],
        name: "Level Two",
      },
      {
        codes: ["BSC CHEMISTRY35", "BSC CHEMISTRY36"],
        name: "Level Three",
      },
      {
        codes: ["BSC CHEMISTRY47", "BSC CHEMISTRY48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "DATA SCIENCE",
    levels: [
      {
        codes: ["BSC DATA SCIENCE11", "BSC DATA SCIENCE12"],
        name: "Lavel One",
      },
      {
        codes: ["BSC DATA SCIENCE23", "BSC DATA SCIENCE24"],
        name: "Level Two",
      },
      {
        codes: ["BSC DATA SCIENCE35", "BSC DATA SCIENCE36"],
        name: "Level Three",
      },
      {
        codes: ["BSC DATA SCIENCE47", "BSC DATA SCIENCE48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "MATHEMATICAL SCIENCES",
    levels: [
      {
        codes: ["BSC MATH SC11", "BSC MATH SC12"],
        name: "Lavel One",
      },
      {
        codes: ["BSC MATH SC23", "BSC MATH SC24"],
        name: "Level Two",
      },
      {
        codes: ["BSC MATH SC35", "BSC MATH SC36"],
        name: "Level Three",
      },
      {
        codes: ["BSC MATH SC47", "BSC MATH SC48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "PHYSICS AND ELECTRONICS",
    levels: [
      {
        codes: ["BSC PHYSICS11", "BSC PHYSICS12"],
        name: "Lavel One",
      },
      {
        codes: ["BSC PHYSICS23", "BSC PHYSICS24"],
        name: "Level Two",
      },
      {
        codes: ["BSC PHYSICS35", "BSC PHYSICS36"],
        name: "Level Three",
      },
      {
        codes: ["BSC PHYSICS47", "BSC PHYSICS48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "SPORTS MANAGEMENT",
    levels: [
      {
        codes: ["BASM11", "BASM12"],
        name: "Lavel One",
      },
      {
        codes: ["BASM23", "BASM24"],
        name: "Level Two",
      },
      {
        codes: ["BASM35", "BASM36"],
        name: "Level Three",
      },
      {
        codes: ["BASM47", "BASM48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "CULTURE AND HERITAGE TOURISM",
    levels: [
      {
        codes: ["BCHT11", "BCHT12"],
        name: "Lavel One",
      },
      {
        codes: ["BCHT23", "BCHT24"],
        name: "Level Two",
      },
      {
        codes: ["BCHT35", "BCHT36"],
        name: "Level Three",
      },
      {
        codes: ["BCHT47", "BCHT48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "CULINARY ARTS",
    levels: [
      {
        codes: ["BCUL11", "BCUL12"],
        name: "Lavel One",
      },
      {
        codes: ["BCUL23", "BCUL24"],
        name: "Level Two",
      },
      {
        codes: ["BCUL35", "BCUL36"],
        name: "Level Three",
      },
      {
        codes: ["BCUL47", "BCUL48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "HOSPITALITY MANAGEMENT",
    levels: [
      {
        codes: ["BSHM11", "BSHM12"],
        name: "Lavel One",
      },
      {
        codes: ["BSHM23", "BSHM24"],
        name: "Level Two",
      },
      {
        codes: ["BSHM35", "BSHM36"],
        name: "Level Three",
      },
      {
        codes: ["BSHM47", "BSHM48"],
        name: "Level Four",
      },
    ],
  },
  {
    name: "TOURISM",
    levels: [
      {
        codes: ["BSTO11", "BSTO12"],
        name: "Lavel One",
      },
      {
        codes: ["BSTO23", "BSTO24"],
        name: "Level Two",
      },
      {
        codes: ["BSTO35", "BSTO36"],
        name: "Level Three",
      },
      {
        codes: ["BSTO47(ST)", "BSTO48(ST)"],
        name: "Level Four",
      },
      {
        codes: ["BSTO47(T&T)", "BSTO48(T&T)"],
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
    const institution = await Institution.findOne({ code: "MZUNI" });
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
