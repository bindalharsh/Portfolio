import { ExternalLink, Github } from "lucide-react";
import Section from "./Section";

const Projects = () => {
  const projects = [
    {
      title: "DailyLog",
      description:
        "A secure journaling app using the MERN stack with JWT authentication and HTTP-only cookies ensuring 100% user data privacy. Implemented 50+ REST API endpoints and scalable MongoDB schemas managing 1,000+ journal entries.",
      tech: [
        "MongoDB",
        "React.js",
        "Node.js",
        "Express.js",
        "JWT",
        "REST API",
        "Redux Toolkit",
      ],
      github: "https://github.com/bindalharsh/DailyLog",
      live: "https://dailylog-v.netlify.app/",
      date: "May 2025",
      highlights: [
        "JWT authentication with HTTP-only cookies",
        "50+ REST API endpoints",
        "Manages 1,000+ journal entries",
        "Optimized Redux Toolkit state handling",
      ],
    },
    {
      title: "CodeSync",
      description:
        "A high-performance collaborative coding platform with real-time synchronization for 50+ concurrent users. Features multi-language execution container, real-time chat, presence detection, and tldraw-based whiteboarding.",
      tech: [
        "React.js",
        "TypeScript",
        "Socket.IO",
        "Node.js",
        "Express.js",
        "CodeMirror",
        "tldraw",
      ],
      github: "https://github.com/bindalharsh/Code-Sync",
      live: "https://codesynced.vercel.app/",
      date: "July 2024",
      highlights: [
        "Supports 50+ concurrent users",
        "Multi-language execution with Piston API",
        "Real-time WebSocket features",
        "Collaborative whiteboarding",
      ],
    },
    {
      title: "AI-Powered Smart Attendance System",
      description:
        "An AI-driven real-time attendance system using Python, OpenCV, and face recognition to automate identity detection and attendance tracking with high accuracy and performance optimization.",
      tech: [
        "Python",
        "OpenCV",
        "Face Recognition",
        "Google Sheets API",
        "SMTP Email",
      ],
      github:
        "https://github.com/bindalharsh/AI-Powered-Smart-Attendance-System",
      date: "April 2024",
      highlights: [
        "Real-time AI attendance with face recognition",
        "Fast, accurate ID via facial embeddings",
        "Attendance stored in Google Sheets",
        "Email alerts for attendance",
        "Reliable end-to-end system",
      ],
    },
    {
      title: "ChatApp",
      description:
        "A real-time chat application enabling 500+ users to register, exchange messages, and communicate securely. Features multi-factor authentication, Ajax-powered auto-scroll interface, and efficient session management.",
      tech: ["PHP", "MySQL", "JavaScript", "Ajax"],
      github: "https://github.com/bindalharsh/chatApp",
      date: "April 2024",
      highlights: [
        "500+ registered users",
        "Multi-factor authentication",
        "Real-time message updates",
        "Secure session management",
      ],
    },

    {
      title: "Blood Bank",
      description:
        "A full-stack MERN web application serving as a centralized blood bank platform, managing records of donors, hospitals, and organizations for efficient blood management. It provides role-based access for Admins, Donors, Hospitals, and Organizations to streamline blood donation, inventory tracking, and event coordination.",
      tech: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
        "Redux Toolkit",
        "Bootstrap",
        "JWT",
      ],
      github: "https://github.com/bindalharsh/BloodBank",
      live: "https://taupe-pastelito-6625e3.netlify.app/login",
      date: "March 2024",
      highlights: [
        "Role-based access for Admin, Donor, Hospital, and Organization",
        "Secure authentication using JWT and bcrypt encryption",
        "Dynamic frontend built with React.js and Redux Toolkit",
        "Backend following MVC architecture using Express.js and MongoDB",
        "Real-time inventory and donation management system",
      ],
    },
    {
      title: "Shopper - Ecommerce Website",
      description:
        "Shopper is a full-stack eCommerce platform built using the MERN stack (MongoDB, Express.js, React.js, Node.js) to provide a seamless online shopping experience. It features a dynamic home page, product listings, shopping cart, smooth checkout process, secure user authentication, and an admin panel to manage products. Custom CSS ensures a modern and responsive design for both desktop and mobile users, demonstrating end-to-end development with real-world eCommerce functionality.",
      tech: ["MongoDB", "Express.js", "React.js", "Node.js", "CSS"],
      github: "https://github.com/bindalharsh/Shopper",
      date: "Nov 2023",
      highlights: [
        "Dynamic home page and product listings",
        "Shopping cart and smooth checkout process",
        "Secure user authentication and registration",
        "Admin panel to manage products",
        "Responsive design for desktop and mobile",
      ],
    },
    // {
    //   title: "Bharat Intern Clone",
    //   description:
    //     "A clone of the Bharat Intern platform built using HTML, CSS, and JavaScript. It replicates the core UI and user experience, including homepage layout, internship listings, navigation menus, search functionality, and interactive buttons. The project demonstrates strong frontend development skills with focus on responsive design, modern layouts, and client-side interactivity without backend integration.",
    //   tech: ["HTML", "CSS", "JavaScript"],
    //   github: "https://github.com/bindalharsh/bharat-intern_clone",
    //   date: "July 2023",
    //   highlights: [
    //     "Replicated homepage layout and internship listings",
    //     "Implemented navigation menus and search functionality",
    //     "Interactive buttons and client-side interactivity",
    //     "Responsive and modern frontend design",
    //   ],
    // },
  ];

  return (
    <Section id="projects" title="Featured Projects" tinted>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <article
            key={project.title}
            className={`flex flex-col gap-5 rounded-2xl border p-6 sm:p-8 ${
              index < 2 ? "bg-raised border-gold/40" : "bg-ink border-line"
            }`}
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold">
                {project.title}
              </h3>
              <span className="text-sm text-muted whitespace-nowrap">
                {project.date}
              </span>
            </div>

            <p className="text-muted leading-relaxed">{project.description}</p>

            <div>
              <h4 className="font-semibold mb-2">Key Highlights:</h4>
              <ul className="space-y-1.5 list-disc pl-5 marker:text-leaf text-muted">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-leaf">
              {project.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="flex gap-3 mt-auto pt-2">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live site`}
                  className="flex items-center gap-2 px-5 py-2.5 bg-gold hover:bg-gold-light text-ink font-semibold rounded-lg transition-colors"
                >
                  <ExternalLink size={18} />
                  <span>Live</span>
                </a>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code`}
                className="flex items-center gap-2 px-5 py-2.5 border border-line hover:border-gold hover:text-gold rounded-lg transition-colors"
              >
                <Github size={18} />
                <span>Code</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
};

export default Projects;
