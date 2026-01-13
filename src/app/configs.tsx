export const configs = {
  chartTheme: {
    grid: {
      line: {
        stroke: "#dddddd",
      },
    },
    axis: {
      ticks: {
        line: {
          strokeWidth: "0px",
        },
      },
    },
    tooltip: {
      container: {
        fontFamily: "Roboto, sans-serif",
        fontSize: "13px",
      },
    },
  },

  charColor: [
    "#A4C3D9",
    "#FF99AC",
    "#77DD77",
    "#FFA347",
    "#D3D3C4",
    "#F285B7",
    "#FFB1C1",
    "#AF99C9",
    "#FF6F61",
    "#B566A3",
    "#FAF783",
    "#85CED0",
    "#D694E1",
    "#FF8882",
    "#B89D70",
  ],
  barColor: [
    "#325fa6",
    "#5697f5",
    "#8D93AB",
    "#77DD77",
    "#12b2ac",
    "#388e3c",
    "#8D93AB",
  ],
  menus: [
    {
      label: "Overview",
      slug: "overview",
      icon: "Building2",
      disabled: false,
    },
    {
      label: "Dashboard",
      slug: "dashboard",
      icon: "Gauge",
      disabled: false,
    },
    {
      label: "Claim",
      slug: "claim",
      icon: "HandCoins",
      disabled: false,
    },
    {
      label: "Member",
      slug: "member",
      icon: "Users",
      disabled: false,
    },
    {
      label: "Provider",
      slug: "provider",
      icon: "Umbrella",
      disabled: false,
    },
    {
      label: "Diagnosis",
      slug: "diagnosis",
      icon: "Stethoscope",
      disabled: false,
    },
    {
      label: "Explorer",
      slug: "explorer",
      icon: "Search",
      disabled: false,
    },
    {
      label: "Monthly Health Insight",
      slug: "utilization",
      icon: "ActivitySquare",
      disabled: false,
    },
    // {
    //   label: "Simulator",
    //   slug: "simulator",
    //   icon: "Box",
    //   disabled: false,
    // },
    {
      label: "Suspicious Activity",
      slug: "suspicious",
      icon: "Activity",
      disabled: false,
    },
    {
      label: "QNA Polis",
      slug: "qna-polis",
      icon: "MessagesSquare",
      disabled: false,
    },
  ],
  options: {
    patientType: [
      {
        label: "Total",
        value: "total",
      },
      {
        label: "Inpatient",
        value: "inpatient",
      },
      {
        label: "Outpatient",
        value: "outpatient",
      },
    ],
    claimType: [
      {
        label: "Total",
        value: "total",
      },
      {
        label: "Cashless",
        value: "cashless",
      },
      {
        label: "Reimbursement",
        value: "reimbursement",
      },
    ],
    metrics: [
      {
        label: "Expenses",
        value: "expenses",
      },
      {
        label: "Transaction",
        value: "transaction",
      },
    ],
    granularity: [
      {
        label: "Monthly",
        value: "monthly",
      },
      {
        label: "Daily",
        value: "daily",
      },
    ],
    ageGender: [
      {
        label: "Age",
        value: "age",
      },
      {
        label: "Gender",
        value: "gender",
      },
    ],
    month: [
      {
        label: "November, 2023",
        value: "202311",
      },
      {
        label: "December, 2023",
        value: "202312",
      },
      {
        label: "January, 2024",
        value: "202401",
      },
      {
        label: "February, 2024",
        value: "202402",
      },
    ],
    averageExpense: [
      {
        label: "Join Date",
        value: "join_date",
      },
      {
        label: "Division",
        value: "division",
      },
      {
        label: "Level",
        value: "level",
      },
    ],
    monthDimension: [
      {
        label: "Month ID",
        value: "monthId",
      },
      {
        label: "Date ID",
        value: "dateId",
        disabled: true,
      },
    ],
    metricOption: [
      {
        label: "Expenses",
        value: "expenses",
      },
      {
        label: "Transaction",
        value: "transaction",
      },
    ],
  },
  keys: {
    gender: ["Male", "Female"],
    age: ["< 20 thn", "20 - 35 thn", "> 35 thn"],
    expenseType: ["Employee", "Dependent"],
    joinDate: ["> 4 thn", "1 - 4 thn", "< 1 thn"],
  },
};

export const newQuestionList = [
  "Bagaimana mekanisme reimbursement yang diatur dalam polis saya?",
  "Berapa batas biaya yang ditanggung untuk kamar dan makan saat rawat inap?",
  "Berapa batasan biaya untuk pemeriksaan dokter spesialis per kunjungan?",
];

export const agents = [
  {
    name: "docretrival",
    label: "DocRetrieval Agent",
    color: "",
  },
  {
    name: "text2sql",
    label: "Text2SQL Agent",
    color: "",
  },
  {
    name: "chartviz",
    label: "ChartViz Agent",
    color: "",
  },
];
