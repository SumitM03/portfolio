import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiFolder } from 'react-icons/fi';
import './Projects.css';

const projectsData = [
  {
    title: 'Student Record Management System',
    description: 'Developed backend modules using Java and JDBC with MySQL integration. Applied SDLC phases including requirement analysis, testing, and documentation.',
    techStack: ['Java', 'JDBC', 'MySQL'],
    features: [
      'Developed backend modules using Java and JDBC with MySQL integration',
      'Applied SDLC phases including requirement analysis, testing, and documentation',
      'Created test cases, performed unit testing, and validated data accuracy'
    ],
    github: 'https://github.com/SumitM03',
    demo: '#'
  },
  {
    title: 'Weather Dashboard',
    description: 'Built a responsive application using OpenWeatherMap API with real-time data.',
    techStack: ['JavaScript', 'API', 'HTML', 'CSS'],
    features: [
      'Built a responsive application using OpenWeatherMap API with real-time data',
      'Implemented search, geolocation, error handling, and dynamic UI updates'
    ],
    github: 'https://github.com/SumitM03',
    demo: '#'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Featured Projects
        </motion.h2>

        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <motion.div 
              key={index}
              className="project-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="project-header">
                <FiFolder className="project-folder-icon" />
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <FiGithub />
                  </a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label="Live Demo">
                    <FiExternalLink />
                  </a>
                </div>
              </div>
              
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              
              <div className="project-features">
                <h4>Key Features:</h4>
                <ul>
                  {project.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              </div>
              
              <ul className="project-tech-stack">
                {project.techStack.map((tech, i) => (
                  <li key={i}>{tech}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
