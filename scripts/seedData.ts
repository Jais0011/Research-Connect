export const seedPassword = "ResearchConnectEmulatorOnly2026!"

export const facultyAccounts = [
  {
    email: "maya.chen@research-connect.test",
    displayName: "Dr. Maya Chen",
    title: "Associate Professor",
    department: "Computer Science",
    office: "Woodward Hall 310C",
    interests: ["Machine Learning", "Health Informatics", "Responsible AI"],
    mentoringPreferences: [
      "Prior research experience is helpful, but not required",
    ],
    studentLevels: ["undergraduate", "graduate"] as const,
  },
  {
    email: "alex.rivera@research-connect.test",
    displayName: "Dr. Alex Rivera",
    title: "Assistant Professor",
    department: "Geography & Earth Sciences",
    office: "McEniry 204",
    interests: ["GIS", "Urban Climate", "Community Research"],
    mentoringPreferences: ["Course projects are welcome"],
    studentLevels: ["undergraduate"] as const,
  },
] as const

export const studentAccounts = [
  {
    email: "omar.mayorga@research-connect.test",
    displayName: "Omar Mayorga",
    majors: ["Computer Science"],
    graduationYear: 2026,
    gpa: 3.5,
    skills: ["Machine Learning", "Data Analysis"],
    interests: ["Health Informatics"],
    coursework: ["ITSC 3160", "CSCI 3350"],
  },
  {
    email: "sophia.martinez@research-connect.test",
    displayName: "Sophia Martinez",
    majors: ["Computer Science", "Data Science"],
    graduationYear: 2027,
    gpa: 3.8,
    skills: ["Python", "Machine Learning"],
    interests: ["Healthcare applications"],
    coursework: ["ITSC 3155"],
  },
  {
    email: "daniel.lee@research-connect.test",
    displayName: "Daniel Lee",
    majors: ["Geography"],
    graduationYear: 2028,
    gpa: 3.6,
    skills: ["GIS", "Data Visualization"],
    interests: ["Urban climate"],
    coursework: ["GEOG 3160"],
  },
] as const
