import type { TeamMember } from '@/lib/types';

export const MENTOR = {
  name: "Dr. Kavita Singh",
  role: "Faculty Mentor, Codeware Coding Club",
  department: "Head, Department of Computer Technology",
  image: "/images/people/kavita-singh.png",
  socials: { linkedin: "https://www.linkedin.com/in/kavita-singh-a497874b" },
  interests: ["Image Processing", "Computer Vision", "Machine Learning", "Biometrics"]
};

export const PRESIDENT = {
  id: "rushikesh-korde",
  name: "Rushikesh Korde",
  image: "/images/people/rushikesh-korde.jpg",
  domain: "App Development",
  role: "President, Android Dev Lead",
  branch: "AIDS",
  year: "3rd",
  languages: "Java, Python",
  socials: {
    github: "https://github.com/korderushi07",
    linkedin: "https://www.linkedin.com/in/rushikesh-korde07"
  },
  project: {
    name: "Lekhan",
    description: "A Marathi-language programming environment that enables users to write and execute code using Marathi keywords, making programming more accessible through regional language computing.",
    technologies: "Frontend: React.js, TypeScript\nProgramming Logic: JavaScript\nCompiler: Custom JavaScript Transpiler\nStyling: CSS3 Variables\nDeployment: Vercel",
    repository: "https://github.com/korderushi07/Lekhan"
  }
} satisfies TeamMember;

// Public profile fields only, with one entry per member.
export const MEMBERS: TeamMember[] = [
  PRESIDENT,
  {
    id: "anushka-tambore",
    name: "Anushka Tambore",
    domain: "Web Development",
    role: "IOS-co-head",
    branch: "Cse(Iot)",
    year: "3rd",
    languages: "Java,HTML,css,java script ,sql ,swift",
    socials: {
      github: "https://github.com/AnushkaTambore",
      linkedin: "https://www.linkedin.com/in/contactanushkatambore"
    },
    project: {
      name: "BrandGuard AI",
      description: "BrandGuard AI is an explainable, human-controlled brand governance platform that evaluates marketing copy, social media posts, brochures, and announcements against approved brand guidelines, terminology rules, registered claims, and verified corporate facts before publication.",
      technologies: "Frontend: React 19, TypeScript, Vite, Tailwind CSS, Lucide Icons. Backend: Python 3.12, FastAPI, SQLAlchemy 2.0. Database: SQLite",
      repository: "https://github.com/AnushkaTambore/brandguard-ai"
    }
  },
  {
    id: "priyanka-vilas-lichade",
    name: "Priyanka Vilas Lichade",
    domain: "App Development",
    role: "Android Co-Head",
    branch: "Computer Technology",
    year: "3rd",
    languages: "C, cpp, Html, CSS, Js, Flutter, Java, Springboot, MySQL",
    socials: {
      github: "https://github.com/PriyankaLichade",
      linkedin: "https://www.linkedin.com/in/priyanka-lichade"
    },
    project: {
      name: "Online Bookstore Management System",
      description: "It's a full-stack web application using HTML, CSS, JavaScript, Java, Spring Boot, and MySQL. It allows users to register, browse books, add them to a cart, and place orders. An admin dashboard manages book inventory through CRUD operations",
      technologies: "Frontend: HTML, CSS, JS  Backend: Springboot Database: MySQL",
      repository: "https://github.com/PriyankaLichade/Online_Bookstore"
    }
  },
  {
    id: "jayshree-gore",
    name: "Jayshree Gore",
    domain: "UI/UX",
    role: "Compliance head",
    branch: "CSE(IoT)",
    year: "3rd",
    languages: "Java, SQL",
    socials: {
      github: "https://github.com/JayshreeGore",
      linkedin: "https://www.linkedin.com/in/jayshree-gore-ab9130379"
    },
    project: {
      name: "Busmate App",
      description: "YCCE BusMate is a smart college transportation application designed for iOS users of Yeshwantrao Chavan College of Engineering (YCCE). It allows students to track college buses in real time, check bus routes, view stop timings, and get estimated arrival information directly from their iPhone.\nThe app provides a simple and user-friendly interface with live GPS tracking, route details, and separate driver and admin functionalities for efficient bus management.\nKey Features:\nReal-time college bus tracking.\nLive GPS location updates.\nBus routes and stop details.\nEstimated bus arrival times.\nDriver login and route selection.\nAdmin dashboard for bus monitoring.\nDaily PIN-based driver authentication.\nSimple and intuitive iOS interface.",
      technologies: "Swift: Primary programming language for iOS app development. Xcode: IDE used to develop, build, and test the iOS application. SwiftUI / UIKit: For designing the iOS user interface. Firebase: For authentication and real-time data management (if integrated). Google Maps / MapKit: For map integration and location tracking. Core Location: For GPS-based live bus tracking. SQLite: For database management. Figma: For UI/UX design and prototyping. XMind: For brainstorming, mind mapping, and project planning. REST API: For communication between the iOS app and backend. Python FastAPI: For backend development. Git & GitHub: For version control and project collaboration"
    }
  },
  {
    id: "akshad-gujarkar",
    name: "Akshad gujarkar",
    domain: "Blockchain",
    role: "BLOCKCHAIN DEV Head",
    isTeamLead: true,
    branch: "AIDS-A",
    year: "3rd",
    languages: "Solidity, Typescript, Rust, Java, C++, C",
    socials: {
      github: "https://github.com/akshadgujarkar",
      linkedin: "https://www.linkedin.com/in/akshad-gujarkar-470b752bb/"
    },
    project: {
      name: "RangeFit ( Swapless Liquidity Rebalancer )",
      description: "RangeFit is a swapless liquidity rebalancing system built around Uniswap v4 concepts. It addresses the inefficiency of traditional liquidity rebalancing, where liquidity providers often need to swap tokens to maintain their desired price ranges.\nRangeFit introduces an approach that dynamically adjusts liquidity ranges according to the existing token balances, minimizing unnecessary swaps and reducing associated transaction costs and slippage. It uses custom smart contract logic, liquidity mathematics, and an automated keeper mechanism to monitor pool conditions and trigger rebalancing when required.\nThe project aims to make concentrated liquidity management more capital-efficient, automated, and accessible for liquidity providers.",
      technologies: "Solidity, Uniswap v4, Foundry, TypeScript, JavaScript, Node.js, React.js, Ethereum, Smart Contracts, DeFi",
      repository: "https://github.com/akshadgujarkar/RangeFit"
    }
  },
  {
    id: "aryan-belsare",
    name: "Aryan Belsare",
    domain: "App Development",
    role: "Apple Dev-Head",
    branch: "Cse(iot)",
    year: "3rd",
    languages: "Swift,Java",
    socials: {
      github: "https://github.com/aryan06as",
      linkedin: "https://www.linkedin.com/in/aryan-belsare-53424b328"
    },
    project: {
      name: "YourBusMate",
      description: "YourBusMate is a smart and user-friendly bus management application designed to make public transportation easier and more convenient. It aims to help users access bus-related information, plan their journeys, and improve their overall travel experience. The application focuses on providing a simple interface, easy navigation, and useful features to make daily commuting more efficient.",
      technologies: "Swift SwiftUI Firebase Xcode"
    }
  },
  {
    id: "nehal-girish-mehta",
    name: "Nehal Girish Mehta",
    domain: "AI/ML",
    role: "AI-ML Lead",
    isTeamLead: true,
    branch: "Artificial Intelligence & Data Science",
    year: "3rd",
    languages: "C, C++, Python",
    socials: {
      github: "https://github.com/NehalM04",
      linkedin: "https://www.linkedin.com/in/nehal-mehta-5840a5373/"
    },
    project: {
      name: "MoodChef",
      description: "MoodChef is a robust, full-stack recipe discovery platform that prioritizes a UX-first methodology. Unlike traditional recipe databases, MoodChef maps culinary choices to emotional states, providing a seamless bridge between a user's mood and their meal.",
      technologies: "Frontend : React, TypeScript, Tailwind, Backend : Node.js, Express.js, Database : PostgreSQL + Drizzle ORM",
      repository: "https://github.com/NehalM04/MoodChef"
    }
  },
  {
    id: "kshitija-ravindra-kolkar",
    name: "Kshitija Ravindra Kolkar",
    domain: "Web Development",
    role: "Web3 Co-head",
    branch: "CSE IoT",
    year: "3rd year",
    languages: "C, C++, Java, kotlin , JavaScript",
    socials: {
      github: "https://github.com/kolkarkshitija1998-cpu",
      linkedin: "https://www.linkedin.com/in/kshitija-kolkar-95b0b9338"
    },
    project: {
      name: "Intern Tracker",
      description: "Internship Application Tracker using Java swing and MySQL",
      technologies: "Java swing , MySQL",
      repository: "https://github.com/kolkarkshitija1998-cpu/InternTracker"
    }
  },
  {
    id: "sahil-sakhare",
    name: "Sahil sakhare",
    domain: "Web Development",
    role: "Bus mate app manager",
    branch: "CSE iot",
    year: "3rd",
    languages: "Java , python",
    socials: {
      github: "https://github.com/sakharesahil06-goku",
      linkedin: "https://www.linkedin.com/in/sahil-sakhare-1a1144334"
    },
    project: {
      name: "Employee name management system",
      description: "An Employee Management System (EMS) is a software application that centralizes and automates core workforce records—such as profiles, roles, departments, compensation, attendance, and leave—replacing error-prone spreadsheets or manual registers, as outlined in the",
      technologies: "Java opps",
      repository: "https://github.com/sakharesahil06-goku/Syntecxhub_-Project_-EmployeeRecordManagement"
    }
  },
  {
    id: "yamini-kakpure",
    name: "Yamini Kakpure",
    domain: "AI/ML",
    role: "Student Welfare Head",
    branch: "Computer Technology",
    year: "3rd year",
    languages: "PYTHON, JAVA, C, REACT, NODE JS",
    socials: {
      github: "https://github.com/YaminiKakpure",
      linkedin: "https://www.linkedin.com/in/yamini-kakpure-835457308"
    },
    project: {
      name: "Purrfect Love – An All-in-One Pet Care Management System",
      description: "Purrfect Love is a full-stack web application that connects pet owners with pet care service providers through a centralized platform. It offers veterinary consultations, grooming, pet training, boarding, and discovery of nearby pet-friendly cafés, restaurants, and pet stores. The application features separate interfaces for pet owners and service providers, enabling pet profile management, appointment booking, service management, availability scheduling, and payment management. The main objective is to simplify pet care and make essential services easily accessible.",
      technologies: "React.js, Vite, HTML, CSS, JavaScript, Framer Motion, Node.js, Express.js, MySQL, Google OAuth 2.0, REST APIs, Git and GitHub.",
      repository: "https://github.com/YaminiKakpure/PurrrFect"
    }
  },
  {
    id: "shamik-modak",
    name: "Shamik Modak",
    domain: "Web Development",
    role: "Lead BusMate App (Android)",
    branch: "Computer Technology",
    year: "3rd",
    languages: "MERN, MySQL, C, C++, Java, Python, R",
    socials: {
      github: "https://github.com/Shamik-Modak",
      linkedin: "https://www.linkedin.com/in/shamikmodak"
    },
    project: {
      name: "WanderLust",
      description: "A site renting platform like AirBnB which have CRUD operations. Authentication and authorisation is also implemented using JWT.",
      technologies: "MERN stack",
      repository: "https://github.com/Shamik-Modak/Wanderlust"
    }
  },
  {
    id: "radha-deshpande",
    name: "Radha Deshpande",
    domain: "Cybersecurity",
    role: "Cybersecurity Head",
    isTeamLead: true,
    branch: "Ctech",
    year: "2nd year",
    languages: "C,C++,bash scripting,linux",
    socials: {
      github: "https://github.com/deshpanderadha103-commits",
      linkedin: "https://www.linkedin.com/in/radha-deshpande-99907b356"
    },
    project: {
      name: "Password Strength Analyzer",
      description: "password strength analyzer based on the type of password the user use n time needed to crack it",
      technologies: "Python Regex (re module) File handling",
      repository: "https://github.com/deshpanderadha103-commits/password-analyzer"
    }
  },
  {
    id: "disha-angalwar",
    name: "Disha Angalwar",
    domain: "Web Development",
    role: "Social media and marketing lead",
    branch: "AIDS",
    year: "3rd",
    languages: "C++, javascript",
    socials: {
      github: "https://github.com/dishaangalwar84",
      linkedin: "https://www.linkedin.com/in/disha-angalwar-a98561265"
    }
  },
  {
    id: "devyanshu-suresh-jasud",
    name: "Devyanshu Suresh Jasud",
    domain: "Web Development",
    role: "Co-Head",
    branch: "IOT",
    year: "Third year",
    languages: "C++, Python, Java, JavaScript, SQL.",
    socials: {
      github: "https://github.com/devyanshujasud-ai",
      linkedin: "https://www.linkedin.com/in/devyanshu03"
    },
    project: {
      name: "Contextual Compression Engine",
      description: "A hierarchical, traceable document compression system that preserves decision-critical information, surfaces contradictions, and supports full drill-down powered by a local LLM.",
      repository: "https://github.com/devyanshujasud-ai/Contextual-Compression-Engine"
    }
  },
  {
    id: "himanshu-borikar",
    name: "Himanshu Borikar",
    domain: "AI/ML",
    role: "AIML Cohead",
    branch: "C Tech",
    year: "3rd Year",
    languages: "Python, C++, C",
    socials: {
      github: "https://github.com/HimanshuB0810",
      linkedin: "https://www.linkedin.com/in/himanshu-borikar"
    },
    project: {
      name: "Self-RAG – Self-Reflective Retrieval-Augmented Generation",
      description: "Developed a self-corrective RAG system using LangGraph that improves answer reliability through adaptive retrieval, document relevance evaluation, and answer-grounding verification. The system dynamically decides whether retrieval is required, evaluates retrieved documents, rewrites queries when necessary, and falls back to web search when PDF evidence is insufficient. It also verifies generated answers against retrieved evidence and iteratively revises unsupported responses.",
      technologies: "Python, LangGraph, LangChain, Groq, Gemini Embeddings, FAISS, Tavily Search, Streamlit, Pydantic, PyPDF",
      repository: "https://github.com/HimanshuB0810/Self-RAG"
    }
  }
];

// Homepage display names and order are independent of the Team page.
const featuredCards = [
  { id: PRESIDENT.id },
  { id: 'devyanshu-suresh-jasud', name: 'Devyanshu Jasud' },
  { id: 'himanshu-borikar' },
];

export const CORE_TEAM = [
  ...featuredCards.flatMap(({ id, name }) => {
    const member = MEMBERS.find((profile) => profile.id === id);
    return member ? [{ ...member, name: name ?? member.name }] : [];
  }),
  ...MEMBERS.filter((member) => member.role && !featuredCards.some((card) => card.id === member.id)),
];

export interface ClubPerson {
  id: string;
  name: string;
  role: string;
  department?: string;
}

export const LEADERSHIP: ClubPerson[] = [];
