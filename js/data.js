// Portfolio Data Extracted from Resume of S. Hari Sri
const portfolioData = {
  personal: {
    name: "S. Hari Sri",
    displayName: "Hari Sri",
    role: "Computer Science Engineering Student",
    roles: [
      "Computer Science Engineer",
      "Full Stack Web Developer",
      "IoT & Embedded Systems Enthusiast",
      "AI & Machine Learning Explorer"
    ],
    tagline: "I blend structured engineering with innovative problem solving to build intelligent, responsive web applications, IoT solutions, and data-driven systems.",
    objective: "Motivated and detail-oriented Computer Science Engineering student with hands-on experience in web development, IT support, IoT, and AI-based projects. Seeking an entry-level Software Developer or IT role where I can apply my technical skills, learn new technologies, and contribute to organizational success.",
    location: "Puducherry, India",
    email: "hari0827sri@gmail.com",
    phone: "+91 9003341489",
    github: "https://github.com/HariSri-27",
    linkedin: "https://www.linkedin.com/in/hari-sri-s-4bb996320?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    resumeUrl: "assets/docs/Hari_Sri_Resume.pdf",
    profileImage: "assets/images/profile.jpg"
  },

  stats: [
    { value: "9.05", label: "B.Tech CGPA", suffix: "/10" },
    { value: "4", label: "Major Projects", suffix: "" },
    { value: "3", label: "Internships Completed", suffix: "" },
    { value: "10+", label: "Technologies Mastered", suffix: "" },
    { value: "∞", label: "Curiosity & Drive", suffix: "" }
  ],

  highlights: [
    {
      icon: "brain",
      title: "AI / ML & Vision",
      description: "Trained and evaluated a YOLOv8 object detection model using agricultural datasets for precision farming."
    },
    {
      icon: "layout",
      title: "Full-Stack Web",
      description: "Developed web-based applications using HTML, CSS, JavaScript, PHP, MySQL, and Flask."
    },
    {
      icon: "cpu",
      title: "IoT & Hardware",
      description: "Engineered IoT-based detection systems using ESP8266, GPS, and accelerometer sensors."
    },
    {
      icon: "shield-check",
      title: "Blockchain & Security",
      description: "Researching digital evidence and chain-of-custody framework with Hyperledger Fabric, SHA-256, and SSI."
    }
  ],

  education: [
    {
      degree: "B.Tech - Computer Science Engineering",
      institution: "Achariya College of Engineering Technology",
      location: "Puducherry",
      duration: "2023-2027",
      grade: "CGPA - 9.05/10",
      status: "Currently Pursuing",
      details: "Core Computer Science Concepts: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Software Engineering, Computer Networking."
    },
    {
      degree: "Higher Secondary Certificate Class XII",
      institution: "Brainy Blooms L'Ecole Internationale Senior Secondary - CBSE School",
      location: "Thirukkanur, Pondicherry",
      duration: "2022-2023",
      grade: "Percentage: 70%",
      status: "Completed",
      details: "Higher secondary education under CBSE curriculum focusing on core science and technical foundations."
    },
    {
      degree: "Secondary School Examination Class X",
      institution: "Brainy Blooms L'Ecole Internationale Senior Secondary - CBSE School",
      location: "Thirukkanur, Pondicherry",
      duration: "2020-2021",
      grade: "Completed (Class X - CBSE)",
      status: "Completed",
      details: "Secondary education with foundational coursework in Mathematics, Science, and Social Studies under CBSE."
    }
  ],

  skillCategories: [
    {
      category: "Programming Languages",
      icon: "code",
      skills: [
        { name: "Python", level: "Proficient", icon: "terminal" },
        { name: "Java", level: "Proficient", icon: "coffee" },
        { name: "JavaScript (Basic)", level: "Basic", icon: "file-code" }
      ]
    },
    {
      category: "Web Development",
      icon: "globe",
      skills: [
        { name: "HTML5", level: "Proficient", icon: "layout" },
        { name: "CSS3", level: "Proficient", icon: "palette" },
        { name: "JavaScript", level: "Basic", icon: "zap" },
        { name: "PHP", level: "Hands-on", icon: "server" },
        { name: "Flask", level: "Hands-on", icon: "layers" }
      ]
    },
    {
      category: "Databases",
      icon: "database",
      skills: [
        { name: "MySQL", level: "Proficient", icon: "database" },
        { name: "MongoDB", level: "Hands-on", icon: "server" }
      ]
    },
    {
      category: "IoT & Hardware",
      icon: "cpu",
      skills: [
        { name: "ESP8266", level: "Hands-on", icon: "cpu" },
        { name: "GPS Module", level: "Hands-on", icon: "map-pin" },
        { name: "GSM Module", level: "Hands-on", icon: "radio" },
        { name: "Accelerometer Sensor", level: "Hands-on", icon: "activity" },
        { name: "Arduino IDE", level: "Proficient", icon: "code-2" }
      ]
    },
    {
      category: "AI/ML & Development Tools",
      icon: "sparkles",
      skills: [
        { name: "AI/ML: Basic concepts", level: "Basic", icon: "eye" },
        { name: "YOLOv8", level: "Hands-on", icon: "eye" },
        { name: "Google Colab", level: "Hands-on", icon: "cloud" },
        { name: "Roboflow", level: "Hands-on", icon: "folder" },
        { name: "GitHub", level: "Proficient", icon: "git-branch" },
        { name: "VS Code", level: "Proficient", icon: "terminal" },
        { name: "Android Studio", level: "Hands-on", icon: "smartphone" }
      ]
    },
    {
      category: "Core Computer Science Concepts",
      icon: "book-open",
      skills: [
        { name: "Data Structures & Algorithms", level: "Core", icon: "git-merge" },
        { name: "Object-Oriented Programming", level: "Core", icon: "box" },
        { name: "Database Management Systems", level: "Core", icon: "database" },
        { name: "Operating Systems", level: "Core", icon: "hard-drive" },
        { name: "Software Engineering", level: "Core", icon: "check-circle" },
        { name: "Computer Networking", level: "Core", icon: "network" }
      ]
    },
    {
      category: "Soft Skills",
      icon: "users",
      skills: [
        { name: "Problem Solving", level: "Core", icon: "check" },
        { name: "Time Management", level: "Core", icon: "clock" },
        { name: "Teamwork", level: "Core", icon: "users" },
        { name: "Leadership Skills", level: "Core", icon: "award" }
      ]
    }
  ],

  projects: [
    {
      id: "blockchain-evidence",
      title: "A Secure Blockchain-Based Digital Evidence, Chain of Custody Framework with Self-Sovereign Identity (SSI) – Final Year Project (2026–2027)",
      category: "Blockchain & Security",
      badge: "Final Year Project (2026–2027)",
      tag: "Blockchain & Security",
      summary: "Developing a blockchain-based digital evidence management system to ensure secure storage, integrity verification, and transparent tracking of digital evidence. Integrating SHA-256 hashing for tamper detection and Self-Sovereign Identity (SSI) concepts for decentralized identity management and secure access control. Exploring Hyperledger Fabric, Decentralized Identifiers (DIDs), and Verifiable Credentials (VCs) to enhance data security, authentication, and auditability.",
      problem: "Traditional digital evidence systems face vulnerabilities regarding secure storage, integrity verification, unauthorized alteration, and lack of auditable transparent tracking.",
      solution: "Developing a blockchain-based digital evidence management system to ensure secure storage, integrity verification, and transparent tracking of digital evidence. Integrating SHA-256 hashing for tamper detection and Self-Sovereign Identity (SSI) concepts for decentralized identity management and secure access control.",
      technologies: ["Hyperledger Fabric", "Blockchain", "SHA-256", "Self-Sovereign Identity (SSI)", "Decentralized Identifiers (DIDs)", "Verifiable Credentials (VCs)", "Python", "Secure Off-chain Storage"],
      features: [
        "Developing a blockchain-based digital evidence management system to ensure secure storage, integrity verification, and transparent tracking of digital evidence.",
        "Integrating SHA-256 hashing for tamper detection.",
        "Self-Sovereign Identity (SSI) concepts for decentralized identity management and secure access control.",
        "Exploring Hyperledger Fabric, Decentralized Identifiers (DIDs), and Verifiable Credentials (VCs) to enhance data security, authentication, and auditability.",
        "Secure off-chain storage combined with on-chain cryptographic verification."
      ],
      myContribution: "Developing the architecture for blockchain-based digital evidence verification, integrating SHA-256 tamper detection hashing, and structuring SSI with Python.",
      status: "Final Year Project (2026–2027)"
    },
    {
      id: "iot-accident-alert",
      title: "Accident Alert System Using IoT",
      category: "IoT & Hardware",
      badge: "IoT Project",
      tag: "IoT & Hardware",
      summary: "Developed an IoT-based accident detection system using ESP8266, GPS, and an accelerometer. Designed a mechanism to detect vehicle tilt and automatically send emergency alerts with location details. Improved the prototype by replacing Arduino with ESP8266 for a compact and efficient solution.",
      problem: "Delayed emergency notification during vehicular accidents leading to critical delays in medical response.",
      solution: "Designed a mechanism to detect vehicle tilt and automatically send emergency alerts with location details using an accelerometer, GPS module, and ESP8266 microcontroller.",
      technologies: ["ESP8266", "GPS Module", "Accelerometer Sensor", "Arduino IDE"],
      features: [
        "Developed an IoT-based accident detection system using ESP8266, GPS, and an accelerometer.",
        "Designed a mechanism to detect vehicle tilt and automatically send emergency alerts with location details.",
        "Improved the prototype by replacing Arduino with ESP8266 for a compact and efficient solution."
      ],
      myContribution: "Developed the circuit configuration, calibrated tilt detection using the accelerometer sensor, and transitioned the prototype from Arduino to ESP8266.",
      status: "Completed Prototype"
    },
    {
      id: "lostlink-network",
      title: "LostLink Network – Lost and Found Management System",
      category: "Web Development",
      badge: "Web Application",
      tag: "Web Development",
      summary: "Developed a web-based application to post, search, and manage lost and found items. Implemented item listing, search functionality, and recovery tracking features. Utilized AI-assisted development tools to improve code quality and development efficiency.",
      problem: "Lack of a centralized, accessible system to record, locate, and claim lost and found possessions across campuses and communities.",
      solution: "Developed a web-based application to post, search, and manage lost and found items with item listing, search functionality, and recovery tracking features.",
      technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
      features: [
        "Developed a web-based application to post, search, and manage lost and found items.",
        "Implemented item listing, search functionality, and recovery tracking features.",
        "Utilized AI-assisted development tools to improve code quality and development efficiency."
      ],
      myContribution: "Developed responsive web interfaces with HTML/CSS/JavaScript, built backend handling in PHP, and configured the MySQL database schema.",
      status: "Completed Project"
    },
    {
      id: "crop-weed-yolo",
      title: "Crop and Weed Detection Using YOLOv8",
      category: "AI & Machine Learning",
      badge: "AI / ML Project",
      tag: "AI & Machine Learning",
      summary: "Trained and evaluated a YOLOv8 object detection model using agricultural datasets. Detected crops and weeds with high accuracy to support precision farming. Analyzed model performance using evaluation metrics and documented results for future improvements.",
      problem: "Manual crop and weed identification in precision farming is labor-intensive and prone to inefficiencies.",
      solution: "Trained and evaluated a YOLOv8 object detection model using agricultural datasets to detect crops and weeds with high accuracy.",
      technologies: ["Python", "YOLOv8", "Google Colab", "Roboflow"],
      features: [
        "Trained and evaluated a YOLOv8 object detection model using agricultural datasets.",
        "Detected crops and weeds with high accuracy to support precision farming.",
        "Analyzed model performance using evaluation metrics and documented results for future improvements."
      ],
      myContribution: "Dataset preparation and annotation in Roboflow, training execution in Google Colab, and evaluation of model accuracy and metrics.",
      status: "Completed Project"
    }
  ],

  internships: [
    {
      company: "Askan Technologies Software Pvt Ltd, Pondicherry",
      role: "Web Development Intern",
      duration: "16/06/2025 - 27/06/2025",
      location: "Pondicherry",
      domain: "Web Development",
      responsibilities: [
        "Developed responsive web pages using HTML, CSS, JavaScript, and Flask.",
        "Assisted in testing, debugging, and maintaining web applications."
      ],
      skills: ["HTML", "CSS", "JavaScript", "Flask", "Testing & Debugging"]
    },
    {
      company: "Integra Software Services Pvt Ltd , Pondicherry",
      role: "IT Support Intern",
      duration: "10/12/2025 - 10/01/2026",
      location: "Pondicherry",
      domain: "IT Support",
      responsibilities: [
        "Provided technical support and resolved hardware and software issues.",
        "Managed user access, email backups, and basic system maintenance."
      ],
      skills: ["IT Support", "Hardware & Software Troubleshooting", "User Access", "Email Backups", "System Maintenance"]
    },
    {
      company: "Kaashiv Infotech, Chennai",
      role: "Android App Development Trainee",
      duration: "2025",
      location: "Chennai",
      domain: "Android App Development",
      responsibilities: [
        "Developed Android application interfaces using Java and Android Studio.",
        "Implemented activity navigation and user interface components.",
        "Gained practical experience in mobile application development."
      ],
      skills: ["Java", "Android Studio", "Activity Navigation", "UI Components", "Mobile Development"]
    }
  ],

  certifications: [
    {
      title: "IBM Skills - Introduction to AI",
      issuer: "IBM Skills",
      icon: "cpu",
      category: "AI/ML",
      description: "Foundational concepts and principles of Artificial Intelligence."
    },
    {
      title: "Microsoft Certificates - Concepts of Cybersecurity ,Generative AI Basics",
      issuer: "Microsoft",
      icon: "shield-check",
      category: "Cybersecurity & GenAI",
      description: "Topics Learning - Network Security, Threat Detection, and Firewall Configuration."
    },
    {
      title: "MongoDB CRUD Operations - MongoDB",
      issuer: "MongoDB",
      icon: "database",
      category: "Databases",
      description: "Creating, reading, updating, and deleting operations in MongoDB."
    },
    {
      title: "Cisco Networking Academy - Digital Awareness and Python Essentials",
      issuer: "Cisco Networking Academy",
      year: "2025",
      icon: "terminal",
      category: "Programming & Networking",
      description: "Digital awareness and essential Python programming."
    },
    {
      title: "NPTEL: Database and Management System",
      issuer: "NPTEL",
      icon: "hard-drive",
      category: "Core CS",
      description: "Database and Management System curriculum and examination."
    }
  ]
};

// Expose globally for both modular scripts and direct HTML scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = portfolioData;
}
