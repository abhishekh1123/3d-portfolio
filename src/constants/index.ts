const navLinks = [
    {
        name: "Projects",
        link: "#work",
    },
    {
        name: "Experience",
        link: "#experience",
    },
    {
        name: "Skills",
        link: "#skills",
    },
    {
        name: "About",
        link: "#about",
    },
];

const words = [
    { text: "AI Products", imgPath: "/images/ideas.svg" },
    { text: "Web Apps", imgPath: "/images/code.svg" },
    { text: "ML Models", imgPath: "/images/concepts.svg" },
    { text: "IoT Systems", imgPath: "/images/designs.svg" },
    { text: "AI Products", imgPath: "/images/ideas.svg" },
    { text: "Web Apps", imgPath: "/images/code.svg" },
    { text: "ML Models", imgPath: "/images/concepts.svg" },
    { text: "IoT Systems", imgPath: "/images/designs.svg" },
];

const counterItems = [
    { value: 12, suffix: "+", label: "Projects Built" },
    { value: 20, suffix: "+", label: "GitHub Repositories" },
    { value: 25, suffix: "+", label: "Technologies Used" },
    { value: 2, suffix: "", label: "Internships Completed" },
];

const logoIconsList = [
    {
        imgPath: "/images/logos/company-logo-1.png",
    },
    {
        imgPath: "/images/logos/company-logo-2.png",
    },
    {
        imgPath: "/images/logos/company-logo-3.png",
    },
    {
        imgPath: "/images/logos/company-logo-4.png",
    },
    {
        imgPath: "/images/logos/company-logo-5.png",
    },
    {
        imgPath: "/images/logos/company-logo-6.png",
    },
    {
        imgPath: "/images/logos/company-logo-7.png",
    },
    {
        imgPath: "/images/logos/company-logo-8.png",
    },
    {
        imgPath: "/images/logos/company-logo-9.png",
    },
    {
        imgPath: "/images/logos/company-logo-10.png",
    },
    {
        imgPath: "/images/logos/company-logo-11.png",
    },
];

const abilities = [
    {
        imgPath: "/images/seo.png",
        title: "Full-Stack Engineering",
        desc: "Building complete systems from frontend interfaces to backend APIs, databases, and deployment pipelines.",
    },
    {
        imgPath: "/images/chat.png",
        title: "AI & Machine Learning",
        desc: "Developing intelligent systems using TensorFlow, Computer Vision, and deep learning for real-world applications.",
    },
    {
        imgPath: "/images/time.png",
        title: "Hardware + Software",
        desc: "Creating end-to-end solutions that bridge hardware (ESP32, sensors) with software (web apps, ML models).",
    },
];

const techStackIcons = [
    {
        name: "React Developer",
        modelPath: "/models/react_logo-transformed.glb",
        scale: 1,
        rotation: [0, 0, 0],
    },
    {
        name: "Python Developer",
        modelPath: "/models/python-transformed.glb",
        scale: 0.8,
        rotation: [0, 0, 0],
    },
    {
        name: "Backend Developer",
        modelPath: "/models/node-transformed.glb",
        scale: 5,
        rotation: [0, -Math.PI / 2, 0],
    },
    {
        name: "Interactive Developer",
        modelPath: "/models/three.js-transformed.glb",
        scale: 0.05,
        rotation: [0, 0, 0],
    },
    {
        name: "Version Control",
        modelPath: "/models/git-svg-transformed.glb",
        scale: 0.05,
        rotation: [0, -Math.PI / 4, 0],
    },
];

const techCategories = [
    {
        category: "Languages",
        items: ["JavaScript", "TypeScript", "Python", "C++", "SQL"],
    },
    {
        category: "Frontend",
        items: ["React", "Tailwind CSS", "Three.js", "Framer Motion"],
    },
    {
        category: "Backend",
        items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "Socket.IO"],
    },
    {
        category: "Databases",
        items: ["MongoDB", "SQL"],
    },
    {
        category: "AI / ML",
        items: [
            "TensorFlow",
            "OpenCV",
            "NumPy",
            "Pandas",
            "Scikit-Learn",
            "Deep Learning",
            "Computer Vision",
        ],
    },
    {
        category: "Hardware / IoT",
        items: ["ESP32", "MPU6050", "Flex Sensors"],
    },
    {
        category: "Dev Tools",
        items: ["Git", "GitHub", "Postman", "VS Code"],
    },
];

const expCards = [
    {
        review: "Built real-time hand gesture recognition systems using TensorFlow, achieving approximately 90–93% recognition accuracy through optimized preprocessing and hyperparameter tuning.",
        imgPath: "/images/exp1.png",
        logoPath: "/images/logo1.png",
        title: "AI/ML Intern",
        company: "National Institute of Electronics and Information Technology (NIELIT)",
        date: "June 2025 – July 2025",
        responsibilities: [
            "Built real-time hand gesture recognition systems using TensorFlow.",
            "Worked with object detection pipelines for gesture classification.",
            "Optimized machine learning models through preprocessing and hyperparameter tuning.",
            "Achieved approximately 90–93% recognition accuracy.",
            "Presented research findings and technical documentation.",
        ],
    },
    {
        review: "Developed CNN-based image classification models and OpenCV preprocessing pipelines, improving model performance through data augmentation and rigorous evaluation.",
        imgPath: "/images/exp2.png",
        logoPath: "/images/logo1.png",
        title: "AI & Machine Learning Research Intern",
        company: "NIELIT",
        date: "July 2024 – August 2024",
        responsibilities: [
            "Built CNN-based image classification models.",
            "Developed OpenCV preprocessing pipelines for data preparation.",
            "Improved model performance using data augmentation techniques.",
            "Evaluated models using Accuracy, Precision, Recall, and Confusion Matrix.",
        ],
    },
];

const educationItems = [
    {
        degree: "Bachelor of Technology",
        field: "Computer Science Engineering",
        institution: "Assam Royal Global University",
        period: "2022 – 2026",
        cgpa: "7.82",
    },
];

const projectsData = [
    {
        title: "Sign Language Translation System",
        description:
            "A complete end-to-end Indian Sign Language translation platform powered by a dual-hand smart glove, ESP32 sensors, machine learning, and a real-time MERN web application.",
        tags: [
            "ESP32",
            "TensorFlow",
            "CNN + LSTM",
            "FastAPI",
            "React",
            "Socket.IO",
            "Node.js",
        ],
        imgPath: "/images/project1.png",
        github: "#",
        live: "",
        featured: true,
    },
    {
        title: "LinkedIn Clone",
        description:
            "Modern MERN Stack social networking platform featuring authentication, user profiles, posts, and responsive UI.",
        tags: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
        imgPath: "/images/project2.png",
        github: "https://github.com/abhishekh1123/LinkedIn-Clone",
        live: "#",
        featured: false,
    },
    {
        title: "Decentralized Test Preparation",
        description:
            "Blockchain-based learning platform built using React, Solidity, and Arbitrum Sepolia where students earn tokens for completing educational activities.",
        tags: ["React", "Solidity", "Arbitrum Sepolia", "Blockchain", "Web3"],
        imgPath: "/images/project3.png",
        github: "https://github.com/abhishekh1123/Decentralized-Test-Preparation",
        live: "",
        featured: false,
    },
    {
        title: "AI/ML Gesture Recognition",
        description:
            "Computer vision project developed during internship using TensorFlow Object Detection and OpenCV for real-time gesture classification.",
        tags: ["TensorFlow", "OpenCV", "Python", "Computer Vision"],
        imgPath: "/images/exp1.png",
        github: "#",
        live: "",
        featured: false,
    },
];

const aboutContent = {
    paragraphs: [
        "I am a Computer Science graduate from India with a strong passion for software engineering, artificial intelligence, and building products that solve real-world problems.",
        "My journey into development started with curiosity about how technology impacts everyday life, and it quickly evolved into a passion for designing scalable applications, intelligent systems, and interactive user experiences.",
        "I enjoy working across the entire software stack—from frontend interfaces to backend architectures, APIs, databases, and machine learning models. My favorite projects combine hardware and software, allowing me to build complete end-to-end systems rather than isolated applications.",
        "Beyond coding, I document my journey on YouTube and Instagram, sharing my progress as I work toward becoming a Software Development Engineer. I believe continuous learning, building consistently, and sharing knowledge are the best ways to grow as an engineer.",
        "Currently I am looking for Software Development Engineer opportunities where I can contribute, learn from experienced engineers, and build impactful software.",
    ],
};

const socialImgs = [
    {
        name: "github",
        imgPath: "/images/github.svg",
        link: "https://github.com/abhishekh1123",
    },
    {
        name: "linkedin",
        imgPath: "/images/linkedin.png",
        link: "https://linkedin.com/in/abhishekh-kumar-9459b6200",
    },
    {
        name: "x",
        imgPath: "/images/x.png",
        link: "https://x.com/abhishekh_1",
    },
    {
        name: "insta",
        imgPath: "/images/insta.png",
        link: "https://www.instagram.com/abhishekh.kumar_11/",
    },
];

export {
    words,
    abilities,
    logoIconsList,
    counterItems,
    expCards,
    socialImgs,
    techStackIcons,
    techCategories,
    navLinks,
    educationItems,
    projectsData,
    aboutContent,
};
