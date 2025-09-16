const programs = [
  {
    name: "ACCOUNTANCY",
    levels: [
      { name: "Level One", codes: ["ACFA 1202"] },
      { name: "Level Two", codes: ["ACCA 2206", "ACFA 2207"] },
      {
        name: "Level Three",
        codes: [
          "ACFM 3214",
          "ACMA 3115",
          "ACMA 3215",
          "ACPT 3216",
          "ACPT 3217",
          "ACFA 3213",
        ],
      },
      {
        name: "Level Four",
        codes: [
          "ACAA 4222N",
          "ACCR 4224",
          "ACFM 4221",
          "ACPA 4225",
          "ACPA 4226",
          "ACPM 4205",
        ],
      },
    ],
  },
  {
    name: "ANTHROPOLOGY",
    levels: [
      { name: "Level One", codes: ["ANTR 1201", "ANTR 1202", "ANTR 1203"] },
      { name: "Level Two", codes: ["ANTR 2201", "ANTR 2202", "ANTR 2203"] },
      {
        name: "Level Three",
        codes: [
          "ANTR 3201",
          "ANTR 3202",
          "ANTR 3203",
          "ANTR 3204",
          "ANTR 3205",
        ],
      },
    ],
  },
  {
    name: "BANKING AND FINANCE",
    levels: [
      { name: "Level Two", codes: ["BFRM 2201"] },
      { name: "Level Three", codes: ["BFIM 3209", "BFTM 3206", "BFLT 3210"] },
      {
        name: "Level Four",
        codes: [
          "BFBL 4212",
          "BFCF 4208",
          "BFCR 3207",
          "BFFS 4214",
          "BFFT 4225",
          "BFTA 4213",
        ],
      },
    ],
  },
  {
    name: "BUSINESS ADMINISTRATION",
    levels: [
      { name: "Level One", codes: ["BAIC 1202", "BAMT 1203"] },
      { name: "Level Two", codes: ["BAMI 2208", "BAEP 2207", "BAOB 2207"] },
      {
        name: "Level Three",
        codes: ["BADA 3213", "BABR 3211", "BACG 3212", "BAAB 3210"],
      },
      {
        name: "Level Four",
        codes: [
          "BAIB 4221",
          "BAOC 4223",
          "BAOL 4224",
          "BAOP 4222",
          "BAPS 3214",
        ],
      },
    ],
  },
  {
    name: "COMMUNICATION AND DEVELOPMENT",
    levels: [
      { name: "Level One", codes: ["CODE 1201"] },
      {
        name: "Level Three",
        codes: ["CODE 3201", "CODE 3203", "CODE 3204", "CODE 3205"],
      },
    ],
  },
  {
    name: "DEVELOPMENT STUDIES",
    levels: [
      { name: "Level One", codes: ["DEVE 1201", "DEVE 1202"] },
      {
        name: "Level Two",
        codes: ["DEVE 2201", "DEVE 2202", "DEVE 2203", "DEVE 2204"],
      },
      {
        name: "Level Three",
        codes: ["DEVE 3201", "DEVE 3202", "DEVE 3203", "DEVE 3204"],
      },
    ],
  },
  {
    name: "ECONOMICS",
    levels: [
      { name: "Level One", codes: ["ECON 1201"] },
      {
        name: "Level Two",
        codes: [
          "ECON 2201",
          "ECON 2202",
          "ECON 2204",
          "ECON 2205",
          "REME 2207",
        ],
      },
      {
        name: "Level Three",
        codes: [
          "ECON 3104",
          "ECON 3201",
          "ECON 3202",
          "ECON 3204",
          "ECON 3205",
          "ECON 3206",
        ],
      },
      {
        name: "Level Four",
        codes: ["ECON 4201", "ECON 4202", "ECON 4204", "ECON 4205N"],
      },
    ],
  },
  {
    name: "EDUCATION",
    levels: [
      { name: "Level One", codes: ["EDUC 1201N", "EDUC 1202"] },
      { name: "Level Two", codes: ["EDUC 2201", "EDUC 2201N", "EDUC 2202"] },
      { name: "Level Three", codes: ["EDUC 3201", "EDUC 3202"] },
    ],
  },
  {
    name: "ENGLISH",
    levels: [
      {
        name: "Level One",
        codes: ["ENGL 1101", "ENGL 1201", "ENGL 1202", "ENGL 1203"],
      },
      {
        name: "Level Two",
        codes: ["ENGL 2201", "ENGL 2203", "ENGL 2204", "LANL 2201"],
      },
      {
        name: "Level Three",
        codes: [
          "ENGL 3201",
          "ENGL 3203",
          "ENGL 3204",
          "ENGL 3205",
          "ENGL 3206",
          "ENGL 3207",
          "ENGL 3208",
          "ENGL 3209",
          "ENGL 3210",
        ],
      },
    ],
  },
  {
    name: "ENVIRONMENTAL STUDIES",
    levels: [
      { name: "Level One", codes: ["ENVM 1202", "ENVM 1204"] },
      { name: "Level Two", codes: ["ENVM 2204", "ENVM 2206", "ENVM 2207"] },
      {
        name: "Level Three",
        codes: [
          "ENVM 3201",
          "ENVM 3202",
          "ENVM 3203",
          "ENVM 3204",
          "ENVM 3207",
        ],
      },
      {
        name: "Level Four",
        codes: [
          "ENV 4204",
          "ENVM 4201",
          "ENVM 4202",
          "ENVM 4203",
          "ENVM 4203N",
          "ENVM 4204",
          "ENVM 4205",
          "ENVM 4505",
        ],
      },
    ],
  },
  {
    name: "HISTORY",
    levels: [
      { name: "Level One", codes: ["HIST 1203"] },
      { name: "Level Two", codes: ["HIST 2204", "HIST 2205", "HIST 2206"] },
      {
        name: "Level Three",
        codes: ["HIST 3205", "HIST 3206", "HIST 3207", "HIST 3208"],
      },
    ],
  },
  {
    name: "HUMAN RESOURCE MANAGEMENT",
    levels: [
      { name: "Level Three", codes: ["HRLR 3205", "HRCC 3204"] },
      {
        name: "Level Four",
        codes: ["HRCB 4209", "HRHS 4210", "HRIM 4211", "HRSM 4212"],
      },
    ],
  },
  {
    name: "LAW",
    levels: [{ name: "Level Three", codes: ["LALL 3220"] }],
  },
  {
    name: "MATHEMATICS",
    levels: [
      { name: "Level One", codes: ["MATH 1201", "MATH 1204"] },
      { name: "Level Two", codes: ["MATH 2104", "MATH 2202", "MATH 2203"] },
      {
        name: "Level Three",
        codes: ["MATH 3201", "MATH 3202", "MATH 3203", "MATH 3204"],
      },
    ],
  },
  {
    name: "POLITICAL SCIENCE",
    levels: [
      { name: "Level One", codes: ["POLS 1201", "POLS 1202"] },
      { name: "Level Two", codes: ["POLS 2201"] },
      {
        name: "Level Three",
        codes: [
          "POLS 3201",
          "POLS 3202",
          "POLS 3204",
          "POLS 3205",
          "POLS 3206",
        ],
      },
    ],
  },
  {
    name: "SOCIAL WORK",
    levels: [
      { name: "Level One", codes: ["SOWK 1201", "SOWK 1202"] },
      { name: "Level Two", codes: ["SOWK 2201", "SOWK 2202", "SOWK 2204"] },
      { name: "Level Three", codes: ["SOWK 3203", "SOWK 3204"] },
    ],
  },
  {
    name: "SPECIAL NEEDS EDUCATION",
    levels: [
      {
        name: "Level One",
        codes: ["SNIE 1201", "SNIE 1202", "SNIE 1203", "SNIE 1204"],
      },
      { name: "Level Two", codes: ["SNIE 2201", "SNIE 2202", "SNIE 2203"] },
      { name: "Level Three", codes: ["SNIE 3201", "SNIE 3202", "SNIE 3203"] },
    ],
  },
  {
    name: "STATISTICS",
    levels: [
      { name: "Level One", codes: ["STAT 1201", "STAT 1202"] },
      { name: "Level Two", codes: ["STAT 2201", "STAT 2202"] },
      {
        name: "Level Three",
        codes: [
          "STAT 3101",
          "STAT 3102",
          "STAT 3201",
          "STAT 3202",
          "STAT 3203",
        ],
      },
      { name: "Level Four", codes: ["STA 4102"] },
    ],
  },
  {
    name: "THEOLOGY AND RELIGIOUS STUDIES",
    levels: [
      { name: "Level One", codes: ["TBRS 1201", "TBRS 1202"] },
      {
        name: "Level Two",
        codes: ["TBRS 2201", "TBRS 2202", "TBRS 2203", "PTBR 2203"],
      },
      {
        name: "Level Three",
        codes: [
          "TBRS 3101",
          "TBRS 3201",
          "TBRS 3202",
          "TBRS 3203",
          "TBRS 3204",
        ],
      },
    ],
  },
];

































































































