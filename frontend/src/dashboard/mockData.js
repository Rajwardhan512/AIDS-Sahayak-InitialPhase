export const complaintStats = {
  total: 120,
  pending: 18,
  inProgress: 14,
  resolved: 72,
  reopened: 6,
  overdue: 10,
};

export const categoryBreakdown = [
  { name: "Infrastructure", count: 40, color: "#2563eb" },
  { name: "Academic", count: 32, color: "#7c3aed" },
  { name: "Internet / Technical", count: 25, color: "#0891b2" },
  { name: "Department", count: 23, color: "#d97706" },
];

export const knowledgeStats = {
  queriesToday: 84,
  successful: 72,
  unanswered: 12,
  topTopics: [
    "Workshops & Events",
    "Internships",
    "Exam Schedule",
    "Faculty Info",
    "Lab Equipment",
  ],
};

export const initialComplaints = [
  {
    id: "CMP-0058",
    title: "Lab 3 Wi-Fi not working since morning",
    category: "Internet / Technical",
    location: "Lab 3",
    priority: "High",
    status: "In Progress",
    assignedTo: "Prof. Kulkarni",
    createdAt: "2026-12-10",
  },
  {
    id: "CMP-0042",
    title: "Projector in Room 204 not turning on before presentation",
    category: "Infrastructure",
    location: "Room 204",
    priority: "High",
    status: "Overdue",
    assignedTo: "Prof. Aghav",
    createdAt: "2026-12-08",
  },
  {
    id: "CMP-0061",
    title: "DBMS Unit 3 approved notes PDF missing from portal",
    category: "Academic",
    location: "AI & DS Dept",
    priority: "Medium",
    status: "Assigned",
    assignedTo: "Prof. Aghav",
    createdAt: "2026-12-11",
  },
  {
    id: "CMP-0055",
    title: "Lab 2 router connectivity issue during practical",
    category: "Internet / Technical",
    location: "Lab 2",
    priority: "Medium",
    status: "Resolved",
    assignedTo: "Prof. Kulkarni",
    createdAt: "2026-12-09",
  },
];

export const initialDocuments = [
  {
    id: 1,
    title: "AI & DS Workshop Notice 2026",
    type: "Notice",
    version: "v1.2",
    status: "Active",
    uploadedBy: "Prof. Aghav",
  },
  {
    id: 2,
    title: "BE AI & DS Syllabus 2026-27",
    type: "Syllabus",
    version: "v2.0",
    status: "Active",
    uploadedBy: "Prof. Bhandari",
  },
  {
    id: 3,
    title: "Semester 7 Internship Circular",
    type: "Circular",
    version: "v1.0",
    status: "Pending Review",
    uploadedBy: "Prof. Aghav",
  },
  {
    id: 4,
    title: "Old Workshop Registration Notice",
    type: "Notice",
    version: "v1.0",
    status: "Expired",
    uploadedBy: "Prof. Kulkarni",
  },
];

export const initialChats = [
  {
    id: 1,
    sender: "student",
    text: "When is the next AI & DS workshop?",
  },
  {
    id: 2,
    sender: "agent",
    agent: "Knowledge Agent",
    text: "The AI & DS Workshop is scheduled for 18 September 2026. Registration closes on 15 September 2026.",
    source: "AI & DS Workshop Notice 2026 (v1.2)",
    feedback: null,
  },
  {
    id: 3,
    sender: "student",
    text: "Explain overfitting in machine learning step by step.",
  },
  {
    id: 4,
    sender: "agent",
    agent: "Doubt-Solving Agent",
    text: "1. Definition: Overfitting happens when a model memorizes training noise instead of learning general patterns.\n2. Symptom: Very high training accuracy but poor validation/test accuracy.\n3. Fix: Use cross-validation, regularization (L1/L2), dropout, or more training data.",
    source: "Machine Learning Unit 2 Notes",
    feedback: null,
  },
];

export const labRecords = [
  {
    id: "LAB-01",
    name: "AI & Deep Learning Lab",
    location: "Room 301",
    inCharge: "Prof. Aghav",
    equipment: "30 Workstations, GPU Nodes, Smart Board",
  },
  {
    id: "LAB-02",
    name: "Data Science & Analytics Lab",
    location: "Room 302",
    inCharge: "Prof. Kulkarni",
    equipment: "30 PCs, Dual-Band Wi-Fi, Projector",
  },
  {
    id: "LAB-03",
    name: "Cloud & Big Data Lab",
    location: "Room 304",
    inCharge: "Prof. Deshmukh",
    equipment: "25 PCs, Linux Server Rack, Projector",
  },
];
