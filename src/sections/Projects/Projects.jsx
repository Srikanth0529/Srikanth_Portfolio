import "../../styles/projects.css";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    category: "Enterprise Recruitment Management System",
    title: "SmartHire",
    tech: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "React",
      "MongoDB",
      "JWT",
      "REST API",
    ],
    points: [
      "Streamlines the end-to-end hiring lifecycle from job posting to candidate onboarding.",
      "Secures user access with JWT authentication and role-based access control.",
      "Supports candidate tracking, interview scheduling, and recruitment analytics dashboards.",
      "Built on scalable enterprise REST APIs connecting a React frontend with MongoDB.",
    ],
    demo:
      "https://drive.google.com/file/d/18sMUoJTsuiCVHkT-wrR_4TtNY44CFiNx/view",
    github:
      "https://github.com/Srikanth0529/SmartHire",
  },

  {
    category: "Gym Management Platform",
    title: "Fitness Gym Management System",
    tech: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "React",
      "MySQL",
      "JWT",
      "REST API",
    ],
    points: [
      "Manages member registrations, active subscriptions, and automated renewal tracking.",
      "Coordinates trainer assignments, personalized workout schedules, and daily attendance.",
      "Secures admin, trainer, and member portals using JWT-based authentication.",
      "Powered by Spring Boot REST APIs, MySQL persistence, and a responsive React interface.",
    ],
    demo:
      "https://drive.google.com/file/d/1jiFPU8vTDXkVlTZpG60Xji0o6uaBzkJY/view?usp=drive_link",
    github:
      "https://github.com/Srikanth0529/fitness-gym-management-system",
  },

  {
    category: "Employee Workforce Management",
    title: "Employee Management System",
    tech: [
      "Java",
      "Spring Boot",
      "React",
      "MySQL",
      "REST API",
    ],
    points: [
      "Handles complete employee lifecycle operations including onboarding, roles, and records.",
      "Structured using a clean layered MVC architecture with Spring Boot and MySQL.",
      "Provides a responsive React admin dashboard for real-time workforce administration.",
      "Validated through comprehensive end-to-end REST API and integration testing.",
    ],
    demo:
      "https://drive.google.com/file/d/1uIyeQSIiU3GVTvRVQ3Fx2IwtPWR5uncp/view",
    github:
      "https://github.com/Srikanth0529/Employee-Management-System",
  },

  {
    category: "Online Shopping Platform",
    title: "E-Commerce Application",
    tech: [
      "Java",
      "Spring Boot",
      
      "React",
      "MySQL",
      "REST API",
    ],
    points: [
      "Supports dynamic product catalog browsing, item management, and order workflows.",
      "Implements interactive shopping cart functionality with real-time quantity and total updates.",
      "Delivers secure backend services built with Spring Boot REST APIs and MySQL.",
      "Features a responsive React storefront designed for seamless multi-device shopping.",
    ],
    github:
      "https://github.com/Srikanth0529/E-Commerce-Web-Application",
  },

  {
    category: "TV Discovery Platform",
    title: "TV Shows Explorer",
    tech: [
      "React",
      "REST API",
    ],
    points: [
      "Integrates public entertainment REST APIs for real-time TV show discovery and metadata.",
      "Enables instant search, genre filtering, and personalized watchlist management.",
      "Built as a fast, responsive single-page frontend application using React.",
    ],
    upcoming: true,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <motion.div
          className="projects-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title projects-title">Projects</h2>
          <p className="section-subtitle">
            Building enterprise-grade applications using modern Java Full Stack technologies.
          </p>
        </motion.div>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              className="card project-card"
            >
              <div className="card-header-row">
                <span className="project-category">{project.category}</span>
                {project.upcoming && (
                  <span className="project-status">● In Progress</span>
                )}
              </div>

              <h3 className="project-title">{project.title}</h3>

              <div className="tech-stack">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <ul className="project-points">
                {project.points.map((point) => (
                  <li key={point} className="point-item">
                    <span className="highlight-dot">●</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {!project.upcoming && (
                <div className="project-buttons">
                  {project.demo && (
                    <a
                      href={project.demo}
                      className="primary-btn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaExternalLinkAlt />
                      Live Demo
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      className="secondary-btn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaGithub />
                      GitHub
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}