/**
 * Areas BawdicSoft hires for. These are not confirmed open vacancies.
 * Set `open: true` once a role is confirmed, and it is labelled as open.
 */
export type Role = {
  title: string;
  department: string;
  work: string;
  requirements: string;
  open?: boolean;
};

export const roles: Role[] = [
  {
    title: "MERN Stack Developer",
    department: "Engineering",
    work: "Develop full-stack applications, optimise performance and look after the user experience end to end.",
    requirements: "Strong JavaScript, React, Node.js and MongoDB. Experience with RESTful APIs.",
  },
  {
    title: "Full Stack Developer",
    department: "Engineering",
    work: "Design and implement complete features, integrate APIs and build for scale.",
    requirements: "Expertise in JavaScript, Python or similar. Familiarity with frameworks such as Django or Angular.",
  },
  {
    title: "Generative AI Developer",
    department: "Engineering",
    work: "Develop and deploy AI models, and integrate them into real applications.",
    requirements: "Strong Python with TensorFlow or PyTorch. Experience with generative models such as LLMs.",
  },
  {
    title: "Python Developer",
    department: "Engineering",
    work: "Write clean, maintainable Python. Develop APIs and integrate them with databases.",
    requirements: "Python with Django or Flask, and experience managing databases.",
  },
  {
    title: "Blockchain Developer",
    department: "Engineering",
    work: "Develop and deploy smart contracts, and connect them to the applications around them.",
    requirements: "Solidity with Ethereum or Hyperledger, and a grasp of cryptographic principles.",
  },
  {
    title: "WordPress Developer",
    department: "Engineering",
    work: "Customise themes and plugins, and keep sites fast and secure.",
    requirements: "PHP, HTML, CSS and JavaScript, with solid WordPress experience.",
  },
  {
    title: "UI/UX Designer",
    department: "UI/UX design",
    work: "Create wireframes, prototypes and finished designs, and run user research.",
    requirements: "Figma, Adobe XD or similar, and a strong understanding of user-centred design.",
  },
];

export const departments = [
  "Engineering",
  "Quality assurance",
  "Project management",
  "Digital marketing",
  "UI/UX design",
  "Other",
] as const;

export const experienceLevels = [
  "Less than 1 year",
  "1 year",
  "2 years",
  "3 years",
  "4 years",
  "5 years or more",
] as const;

export const hiringSteps = [
  {
    name: "Application",
    text: "Send your resume and tell us what you like to build. The team reads each application against the work we do.",
  },
  {
    name: "Interview",
    text: "If there is a match, you meet the team. Expect a technical assessment, and time for your questions about us.",
  },
  {
    name: "Onboarding",
    text: "You start with training, resources and people to ask, so you can settle in and contribute.",
  },
] as const;

export const RESUME_MAX_BYTES = 4 * 1024 * 1024;
export const RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"] as const;
