const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Portfolio = require('./models/Portfolio');

dotenv.config();

const seedData = async () => {
    try {
        console.log('Attempting to connect to MongoDB...');
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000
        });
        console.log('MongoDB Connected Successfully');

        // Initial Data to match the "filled up" portfolio user liked
        const portfolioData = {
            name: 'Shlok Kumar Gupta',
            role: 'Full Stack Developer',
            profileImage: '/profile_pic.jpg',
            heroImage: '/profile_pic.jpg',
            about: 'Passionate Full Stack Developer dedicated to building scalable, user-centric solutions. With expertise in the MERN stack, Next.js, and AI-driven platforms, I bridge the gap between complex backend logic and intuitive frontend experiences.',
            education: [
                {
                    institution: 'Shaheed Bhagat Singh State University',
                    degree: 'B.Tech - Computer Science',
                    year: '2022 - 2026',
                    batch: '2022-2026',
                    cgpa: '7.0'
                }
            ],
            socialLinks: {
                github: 'https://github.com/Shlokgupta0512',
                linkedin: 'https://www.linkedin.com/in/shlok-gupta-15458228b/',
                instagram: 'https://instagram.com/shlokgupta'
            },
            email: 'shlokg166@gmail.com',
            phone: '9140174433',
            skills: [
                {
                    category: "Frontend",
                    subtitle: "Crafting User Interfaces",
                    mastery: 92,
                    items: ["React.js", "Next.js", "Angular", "Tailwind CSS", "TypeScript", "Framer Motion"],
                    iconName: "Globe"
                },
                {
                    category: "Backend",
                    subtitle: "Server Side Logic",
                    mastery: 88,
                    items: ["Node.js", "Express.js", "NestJS", "Restful API", "Authentication & Authorization (JWT)"],
                    iconName: "Server"
                },
                {
                    category: "Database",
                    subtitle: "Data Management",
                    mastery: 85,
                    items: ["MongoDB", "PostgreSQL", "MongoDB Compass", "SQL"],
                    iconName: "Database"
                },
                {
                    category: "Programming Languages",
                    subtitle: "Polyglot Coding",
                    mastery: 90,
                    items: ["JavaScript", "Python", "TypeScript", "PHP", "HTML/CSS"],
                    iconName: "Code2"
                },
                {
                    category: "Tools & Platforms",
                    subtitle: "Dev Ecosystem",
                    mastery: 82,
                    items: ["Git & GitHub", "Linux", "AWS S3", "Figma", "Postman", "VS Code"],
                    iconName: "Cpu"
                },
                {
                    category: "Zoho Ecosystem",
                    subtitle: "Enterprise Solutions",
                    mastery: 80,
                    items: ["Zoho Creator", "Zoho CRM", "Deluge Scripting", "Zoho Flow"],
                    iconName: "Terminal"
                }
            ],
            projects: [
                {
                    title: "FormScratch - AI Form Builder",
                    description: "A SaaS platform that enables users to generate, share, and manage custom forms powered by AI. Users can describe the form they want in plain English and the app generates form fields instantly. Built with React, Next.js, Tailwind CSS, Gemini API, and Supabase.",
                    liveLink: "https://github.com/Shlokgupta0512",
                    githubLink: "https://github.com/Shlokgupta0512",
                    tags: ["React", "Next.js", "Gemini API", "Supabase", "Tailwind CSS"]
                },
                {
                    title: "Job Portal",
                    description: "A full-stack MERN platform designed to connect job seekers with employers. Features a dual-role system, resume upload, real-time notifications, and an advanced search and filtering system. Implemented JWT-based authentication and role-based access control.",
                    liveLink: "https://github.com/Shlokgupta0512",
                    githubLink: "https://github.com/Shlokgupta0512",
                    tags: ["MongoDB", "Express.js", "React", "Node.js", "JWT", "Docker"]
                }
            ],
            experience: [
                {
                    role: 'Zoho Developer',
                    company: 'KG CRM Solutions LLP',
                    duration: 'Nov 2025 - Present',
                    description: 'Developed and optimized Zoho Creator applications with Forms, Reports, Dashboards & Pages. Implemented Deluge scripting for server-side validations and automation logic. Designed multi-level approval workflows and integrated email/SMS notifications.'
                },
                {
                    role: 'Full Stack Developer',
                    company: 'Freelance',
                    duration: 'Feb 2025 - Oct 2025',
                    description: 'Managed the complete project lifecycle for multiple clients using the MERN Stack. Created modern, user-friendly interfaces using React and Tailwind CSS, following Figma prototypes.'
                },
                {
                    role: 'Full Stack Developer',
                    company: 'Zidio Development',
                    duration: 'Jun 2024 - Jan 2025',
                    description: 'Utilized MERN stack for end-to-end development of the platform. Implemented JWT-based authentication and role-based access control. Integrated AWS S3 for storage and automated applicant shortlisting.'
                },
                {
                    role: 'Web Developer Intern',
                    company: 'RT map Tech Solutions',
                    duration: 'Jun 2023 - Jul 2023',
                    description: 'Built clean and efficient front-end components using React and Node.js. Applied code refactoring and design patterns to ensure a robust structure, increasing user adoption by 15%.'
                }
            ],
            certifications: []
        };

        await Portfolio.deleteMany({}); // Clear old data
        await Portfolio.create(portfolioData);

        console.log('Portfolio Data Seeded Successfully!');
        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
