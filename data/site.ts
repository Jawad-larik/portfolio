/** Edit this file to change any content on the site. Empty strings hide the related link. */
export const site = {
  name: "Muhammad Jawad Larik",
  first: "Muhammad",
  last: "Jawad Larik",
  eyebrow: ["BSIT Student", "Python & AI Developer"],
  title: "Muhammad Jawad Larik — Python & AI Developer",
  description:
    "Portfolio of Muhammad Jawad Larik, a BSIT student and Python & AI developer building practical software, automation systems and data-driven applications.",
  intro:
    "I build practical software, automation systems, and data-driven applications. Passionate about Python, AI, web development, and creating solutions that make a real impact.",
  status: "Open to internships & freelance work",
  orgs: [
    "Technify Institute",
    "Gexton Education",
    "University of Sindh",
    "Fitness Academy PVT Ltd",
    "MUET",
    "PAFLA",
    "IBA Sukkur",
    "SkillUP",
  ],
  url: "https://jawadlarik.vercel.app",
  email: "jawadlarik.work@gmail.com",
  resume: "/resume.pdf", // put your PDF at public/resume.pdf
  social: {
    github: "https://github.com/Jawad-larik",
    linkedin: "https://www.linkedin.com/in/jawad-larik01",
    website: "https://jawadlarik.vercel.app",
    x: "", // add your X profile URL to show the icon
  },
  highlights: [
    { icon: "code", title: "Development", text: "Building modern web applications and automation systems." },
    { icon: "brain", title: "AI & Data Science", text: "Turning data into insights and building intelligent solutions." },
    { icon: "dumbbell", title: "Fitness & Discipline", text: "Strong body, focused mind, better performance." },
    { icon: "cap", title: "Education & Growth", text: "BSIT at University of Sindh. Always learning." },
  ],
  aboutTitle: "Turning Ideas into Real Solutions",
  about:
    "I’m a BSIT student at the University of Sindh, Jamshoro, with a strong interest in Python, AI, and full-stack development. I enjoy building projects that solve real problems, from fitness platforms to data analytics tools. My goal is to grow as a developer, gain real-world experience, and contribute to meaningful products while continuously learning and improving.",
  facts: [
    ["Education", "BS Information Technology, University of Sindh, Jamshoro"],
    ["Career direction", "Python Automation, AI, Data Science, Web Development, Freelancing"],
    ["Interests", "Fitness, Boxing, Meditation, Technology, Self-Improvement"],
  ],
  skills: {
    Programming: ["Python", "Java", "JavaScript / TypeScript"],
    Web: ["Next.js", "React", "Tailwind CSS", "HTML & CSS"],
    "Data & AI": ["Pandas", "NumPy", "Machine Learning", "Streamlit"],
    Databases: ["PostgreSQL", "Supabase"],
    Tools: ["Git & GitHub", "VS Code"],
  } as Record<string, string[]>,
  projects: [
    { title: "FitBoundary", sub: "Fitness Web Platform", desc: "A modern fitness platform with personalized plans, nutrition, and progress monitoring.", tags: ["Next.js", "Supabase", "Tailwind"], demo: "", repo: "", image: "" },
    { title: "University ERP", sub: "Attendance Analytics", desc: "Streamlit dashboard to analyze attendance data with insights and visualizations.", tags: ["Python", "Streamlit", "Pandas"], demo: "", repo: "", image: "" },
    { title: "AI Resume Screening", sub: "Machine Learning", desc: "Automatically screens resumes using NLP and ML to rank the best candidates.", tags: ["Python", "NLP", "Scikit-learn"], demo: "", repo: "", image: "" },
  ],
  experience: [
    { org: "Technify Institute", role: "Data Science Intern", when: "2025", text: "Worked on data analysis and built the University ERP Attendance Analytics module (Streamlit)." },
    { org: "Gexton Education", role: "Python Internship", when: "2025", text: "Completed advanced Python projects and gained hands-on development experience." },
    { org: "Personal & University Projects", role: "Multiple projects", when: "2024 – Present", text: "Built real-world projects including FitBoundary, AI systems, and web applications." },
  ],
  education: { school: "University of Sindh", degree: "BS Information Technology", place: "Jamshoro, Hyderabad", grad: "Expected graduation: 2027" },
  coursework: ["Mobile Application Development", "Database Systems", "Computer Networks", "Web Technologies", "AI & Data Science", "Operating System"],
  certs: [
    ["Certified Fitness Trainer (Level 1)", "Fitness Academy PVT Ltd · Distinction"],
    ["Data Science Course", "Top position & Academic Excellence Award · MUET / Gexton Education"],
    ["Advance Python Programming", "Gexton Education · 3 months"],
    ["Google Soft Skills", "PAFLA"],
    ["Gaming & Animation Certificate", "IBA Sukkur · Govt. Sindh Funded"],
    ["SkillUP Introduction to AI", "SkillUP"],
  ],
  contactText: "I’m always open to new opportunities, collaborations, and interesting projects. Feel free to reach out!",
};
