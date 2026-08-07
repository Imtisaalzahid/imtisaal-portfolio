export const personalInfo = {
  name: "Imtisaal Zahid",
  brand: "IMTISAAL",
  title: "AI/ML & Agentic AI Engineer",
  titleRoles: [
    "AI/ML & Agentic AI Engineer",
    "Reinforcement Learning (RL) Specialist",
    "Deep Neural Networks (DNN) Engineer",
    "Full Stack Web Developer"
  ],
  subtitle: "Engineering intelligent systems with Python, Deep Neural Networks (DNN), Reinforcement Learning (RL), and Agentic AI. Specializing in Computer Vision, Predictive Analytics, and Market-Based Web Applications.",
  bio: "Computer Science graduate with an AI specialization and 4+ years of hands-on software engineering experience. Proven expertise in Reinforcement Learning (RL), Deep Neural Networks (DNN), Agentic AI architectures, Computer Vision, and production-grade full-stack web applications for global commercial markets.",
  profileImage: "/profile.png",
  resumeUrl: "/resume.pdf",
  location: "Rawalpindi / Islamabad, Pakistan",
  email: "imtisaalzahid@gmail.com",
  phone: "+92 336 5007499",
  whatsapp: "https://wa.me/923365007499",
  github: "https://github.com/Imtisaalzahid",
  linkedin: "https://www.linkedin.com/in/imtisaal-zahid",
  instagram: "https://instagram.com/imtisaalzahid134",
  status: "Open to AI & Commercial Software Opportunities",
  stats: [
    { value: "15+", label: "Projects Completed" },
    { value: "6+", label: "Professional Certifications" },
    { value: "4+", label: "Years Experience" },
    { value: "12+", label: "Technologies Mastered" }
  ]
};

export const skillCategories = [
  {
    category: "AI, Deep Learning & Agentic Systems",
    id: "ai",
    skills: [
      { name: "Agentic AI",                  level: 92, icon: "cpu" },
      { name: "Reinforcement Learning (RL)",  level: 88, icon: "target" },
      { name: "Deep Neural Networks (DNN)",   level: 94, icon: "network" },
      { name: "Python",                      level: 95, icon: "code" },
      { name: "Machine Learning",            level: 90, icon: "cpu" },
      { name: "TensorFlow & PyTorch",        level: 88, icon: "cpu" },
      { name: "OpenCV & Computer Vision",    level: 89, icon: "eye" },
      { name: "YOLO (v8/v11)",               level: 88, icon: "target" },
      { name: "CNN & Transformers",          level: 91, icon: "network" },
      { name: "NLP & Vector Databases",       level: 85, icon: "message" },
      { name: "Data Science & Pandas",       level: 92, icon: "bar-chart" },
    ]
  },
  {
    category: "Programming Languages",
    id: "programming",
    skills: [
      { name: "Python",     level: 95, icon: "code" },
      { name: "JavaScript", level: 86, icon: "code" },
      { name: "C++",        level: 85, icon: "code" },
      { name: "HTML5",      level: 90, icon: "code" },
      { name: "CSS3",       level: 88, icon: "code" },
      { name: "SQL",        level: 88, icon: "database" },
    ]
  },
  {
    category: "Web & Full Stack Frameworks",
    id: "web",
    skills: [
      { name: "React.js",          level: 88, icon: "globe" },
      { name: "Node.js & Express", level: 82, icon: "server" },
      { name: "Tailwind CSS",      level: 90, icon: "layout" },
      { name: "REST APIs",         level: 88, icon: "server" },
      { name: "System Architecture", level: 86, icon: "box" },
    ]
  },
  {
    category: "Database & Tools",
    id: "database",
    skills: [
      { name: "MySQL",               level: 88, icon: "database" },
      { name: "MongoDB",             level: 82, icon: "database" },
      { name: "Docker & Git",        level: 84, icon: "box" },
      { name: "Data Visualization",  level: 90, icon: "bar-chart" },
    ]
  }
];

export const certifications = [
  {
    title: "Data Analysis with Python",
    issuer: "IBM Developer Skills Network",
    type: "Professional Certification",
    badge: "IBM Certified",
    year: "2024"
  },
  {
    title: "Python 101 for Data Science",
    issuer: "IBM Developer Skills Network",
    type: "Professional Certification",
    badge: "IBM Certified",
    year: "2024"
  },
  {
    title: "Prompt Engineering Certificate",
    issuer: "IBM",
    type: "Professional Certification",
    badge: "IBM Certified",
    year: "2024"
  },
  {
    title: "AI Fluency Certificate",
    issuer: "Anthropic",
    type: "AI Certification",
    badge: "Anthropic Certified",
    year: "2025"
  },
  {
    title: "Claude 101 AI Course",
    issuer: "Anthropic",
    type: "AI Course Certification",
    badge: "Anthropic Certified",
    year: "2025"
  },
  {
    title: "Intro to ML",
    issuer: "Anthropic",
    type: "Machine Learning Certification",
    badge: "Anthropic Certified",
    year: "2025"
  }
];

export const experience = [
  {
    role: "AI & Full Stack Engineer",
    company: "Commercial Software Solutions",
    period: "2022 - Present (4+ Years)",
    description: "Architected and delivered 15+ production applications across AI/ML, Computer Vision, Agentic AI, and commercial client websites. Trained Deep Neural Networks (DNN) and Reinforcement Learning agents while maintaining responsive web frontend systems.",
    highlights: ["Agentic AI Workflows", "RL & Deep Learning Systems", "Commercial Full-Stack Web Apps"]
  },
  {
    role: "Frontend & Web Developer",
    company: "AIOH Software Solutions",
    period: "2023 - 2025",
    description: "Developed responsive, high-performance web applications using React, JavaScript, and modern styling frameworks. Created dynamic web platforms with interactive UIs and cross-device responsiveness.",
    highlights: ["Interactive UI Design", "Frontend Optimization", "Market-Based Client Projects"]
  },
  {
    role: "Backend & Systems Developer",
    company: "Inventory Management & Systems",
    period: "2023",
    description: "Designed and implemented comprehensive backend systems for enterprise clients. Built RESTful API endpoints, database architecture, and business logic for tracking and managing inventory operations.",
    highlights: ["Database Architecture", "REST API Development", "System Optimization"]
  }
];

// Technical / AI Showcase Projects
export const projects = [
  {
    id: "rl-maze-agents",
    title: "RL-Based Maze Agents",
    category: "AI/ML",
    description: "Autonomous maze-navigating agent built using Q-Learning and Proximal Policy Optimization (PPO). Evaluated in Gymnasium environments with real-time policy visualizer, reward function shaping, and dynamic obstacle resolution.",
    tech: ["Python", "Reinforcement Learning", "Q-Learning", "PPO", "PyTorch", "Gymnasium"],
    github: "https://github.com/Imtisaalzahid",
    liveDemo: "https://imtisaalzahid.vercel.app",
    image: "/rl_maze_agent.png",
    stats: "99.4% Path Optimization",
    featured: true
  },
  {
    id: "fake-news-detection",
    title: "Fake News Detection System",
    category: "Deep Learning",
    description: "Advanced NLP classification engine leveraging Deep Neural Networks (DNN), TF-IDF vectorization, and Keras/TensorFlow. Classifies text news streams in real-time to combat misinformation with high precision.",
    tech: ["Python", "TensorFlow", "Deep Neural Networks (DNN)", "Keras", "TF-IDF", "NLP"],
    github: "https://github.com/Imtisaalzahid",
    liveDemo: "https://imtisaalzahid.vercel.app",
    image: "/fake_news_detection.png",
    stats: "94% Classification Accuracy",
    featured: true
  },
  {
    id: "deep-fake-detection",
    title: "Deepfake Detection System",
    category: "Computer Vision",
    description: "High-performance deep learning pipeline utilizing Convolutional Neural Networks (CNN) and OpenCV to detect synthesized deepfake media, face swap artifacts, and video frame anomalies in real time.",
    tech: ["Python", "TensorFlow", "CNN", "OpenCV", "Deep Learning", "Facial Mesh"],
    github: "https://github.com/Imtisaalzahid",
    liveDemo: "https://imtisaalzahid.vercel.app",
    image: "/deepfake_detection.png",
    stats: "Real-time 60 FPS Verification",
    featured: true
  },
  {
    id: "human-vs-ai-art-classifier",
    title: "Human Art vs AI Art Classifier",
    category: "Deep Learning",
    description: "Fine-grained visual discriminator trained with Vision Transformers (ViT) and ResNet-50 backbones to distinguish between human-crafted artwork and generative AI outputs (Midjourney, DALL-E, Stable Diffusion).",
    tech: ["Python", "PyTorch", "Vision Transformer", "ResNet-50", "Deep Neural Networks", "Computer Vision"],
    github: "https://github.com/Imtisaalzahid",
    liveDemo: "https://imtisaalzahid.vercel.app",
    image: "/art_classifier.png",
    stats: "96.8% Fine-Grained Accuracy",
    featured: true
  },
  {
    id: "cats-dogs-classifier",
    title: "Cats & Dogs Classifier",
    category: "Computer Vision",
    description: "Binary image classification system built with Convolutional Neural Networks (CNN) and TensorFlow. Accurately distinguishes between cats and dogs from live camera feeds and uploaded images using transfer learning on VGG16 backbone.",
    tech: ["Python", "TensorFlow", "CNN", "VGG16", "Computer Vision", "Transfer Learning"],
    github: "https://github.com/Imtisaalzahid",
    liveDemo: "https://imtisaalzahid.vercel.app",
    image: "/cats_dogs_classifier.png",
    stats: "98.2% Classification Accuracy",
    featured: true
  },
  {
    id: "realtime-object-detection",
    title: "Real-Time Object Detection",
    category: "Computer Vision",
    description: "High-speed real-time object detection pipeline powered by YOLO v8/v11 and OpenCV. Detects and tracks 80+ object classes from webcam streams and video files at 60 FPS with annotated bounding boxes and confidence scores.",
    tech: ["Python", "YOLO v8/v11", "OpenCV", "PyTorch", "Computer Vision", "Real-Time AI"],
    github: "https://github.com/Imtisaalzahid",
    liveDemo: "https://imtisaalzahid.vercel.app",
    image: "/realtime_object_detection.png",
    stats: "60 FPS · 80+ Object Classes",
    featured: true
  },
  {
    id: "agentic-ai-workflow",
    title: "Agentic AI Autonomous Workflow",
    category: "Agentic AI",
    description: "Multi-agent orchestration platform powered by Anthropic Claude API, tool-use protocols, and vector databases. Automates complex multi-step reasoning, dynamic tool selection, and autonomous execution.",
    tech: ["Python", "Agentic AI", "Anthropic Claude API", "LangChain", "Tool Calling", "Vector DB"],
    github: "https://github.com/Imtisaalzahid",
    liveDemo: "https://imtisaalzahid.vercel.app",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?q=80&w=800&auto=format&fit=crop",
    stats: "Multi-Agent Automation",
    featured: false
  },
  {
    id: "bitcoin-prediction",
    title: "Bitcoin Prediction Model",
    category: "AI/ML",
    description: "Time-series predictive analytics model using LSTM neural networks and machine learning algorithms. Fetches live financial data via Yahoo Finance API to project trend momentum and volatility.",
    tech: ["Python", "Machine Learning", "LSTM", "Yahoo Finance API", "Data Visualization"],
    github: "https://github.com/Imtisaalzahid",
    liveDemo: "https://imtisaalzahid.vercel.app",
    image: "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?q=80&w=800&auto=format&fit=crop",
    stats: "95%+ Prediction Confidence",
    featured: false
  }
];

// Commercial Market-Based Client Projects (for Work Portfolio)
export const marketProjects = [
  {
    id: "pnp-pet-hospital",
    title: "P&N Pet Hospital and Services",
    domain: "pnpethospital.site",
    liveUrl: "https://www.pnpethsopital.site",
    category: "Veterinary Healthcare",
    description: "Comprehensive digital portal and online appointment management system for P&N Pet Hospital and Services. Features veterinary service bookings, emergency pet care tracking, interactive medical guides, and client patient management.",
    tech: ["React", "Node.js", "Tailwind CSS", "REST API", "Healthcare Portal"],
    badgeBg: "bg-slate-800 text-cyan-400 border-slate-700"
  },
  {
    id: "basit-events",
    title: "Basit Events",
    domain: "www.basitevents.site",
    liveUrl: "https://www.basitevents.site",
    category: "Event Management & Catering",
    description: "Premium event planning and wedding management web platform. Showcases luxury venue decoration, catering packages, interactive booking inquiry forms, and high-definition event galleries.",
    tech: ["React", "JavaScript", "Tailwind CSS", "Framer Motion", "Event Management UI"],
    badgeBg: "bg-slate-800 text-rose-400 border-slate-700"
  },
  {
    id: "homixa",
    title: "Homixa",
    domain: "homixa.us",
    liveUrl: "https://homixa.us",
    category: "Smart Home & Real Estate",
    description: "Modern commercial platform for smart home automation, interior architecture design services, and luxury property listings featuring interactive product catalogs and instant client lead routing.",
    tech: ["React", "Vite", "Tailwind CSS", "Dynamic Showcase", "REST APIs"],
    badgeBg: "bg-slate-800 text-amber-400 border-slate-700"
  },
  {
    id: "travel-and-tour",
    title: "Travel & Tour",
    domain: "www.travelandtour.us",
    liveUrl: "https://www.travelandtour.us",
    category: "Travel & Tourism",
    description: "Full-service travel booking and vacation discovery portal providing customized tour packages, flight & hotel booking forms, destination guides, and interactive travel itinerary planners.",
    tech: ["React", "Node.js", "API Integration", "Interactive Maps", "Travel Web App"],
    badgeBg: "bg-slate-800 text-sky-400 border-slate-700"
  },
  {
    id: "produx-design",
    title: "Produx Design",
    domain: "produx.design",
    liveUrl: "https://produx.design",
    category: "Product Design Agency",
    description: "Premium digital product design agency website showcasing UI/UX design services, brand identity, and interactive digital product portfolios with modern design systems.",
    tech: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Design System"],
    badgeBg: "bg-slate-800 text-violet-400 border-slate-700"
  },
  {
    id: "greencross-vets",
    title: "Greencross Vets",
    domain: "www.greencrossvets.com.au",
    liveUrl: "https://www.greencrossvets.com.au",
    category: "Veterinary Care Network",
    description: "Enterprise web portal for Australia's leading veterinary healthcare network. Supports online pet health appointments, clinic branch finder, pet wellness plans, and healthcare resources.",
    tech: ["React", "Enterprise UX", "Location APIs", "Health Portal", "Responsive Web"],
    badgeBg: "bg-slate-800 text-emerald-400 border-slate-700"
  }
];


