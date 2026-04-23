import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiGlobe, FiDatabase, FiCheckCircle, FiTool, FiUsers } from 'react-icons/fi';
import './Skills.css';

const skillCategories = [
  {
    title: 'Programming',
    icon: <FiCode className="skill-icon" />,
    skills: [
      { name: 'Java', level: 85 },
      { name: 'SQL', level: 80 },
      { name: 'C', level: 75 },
      { name: 'Python (Basics)', level: 60 }
    ]
  },
  {
    title: 'Web Technologies',
    icon: <FiGlobe className="skill-icon" />,
    skills: [
      { name: 'HTML5', level: 90 },
      { name: 'CSS3', level: 85 },
      { name: 'JavaScript', level: 80 },
      { name: 'React', level: 65 }
    ]
  },
  {
    title: 'Database & DBMS',
    icon: <FiDatabase className="skill-icon" />,
    skills: [
      { name: 'MySQL', level: 85 },
      { name: 'DBMS Concepts', level: 80 },
      { name: 'JDBC', level: 75 }
    ]
  },
  {
    title: 'Testing',
    icon: <FiCheckCircle className="skill-icon" />,
    skills: [
      { name: 'Unit Testing', level: 75 },
      { name: 'Test Case Creation', level: 80 },
      { name: 'Debugging', level: 85 }
    ]
  },
  {
    title: 'Tools & Methods',
    icon: <FiTool className="skill-icon" />,
    skills: [
      { name: 'Git & GitHub', level: 85 },
      { name: 'VS Code', level: 90 },
      { name: 'SDLC', level: 85 },
      { name: 'Requirement Analysis', level: 80 },
      { name: 'Technical Documentation', level: 80 }
    ]
  },
  {
    title: 'Behavioral Skills',
    icon: <FiUsers className="skill-icon" />,
    skills: [
      { name: 'Team Player', level: 90 },
      { name: 'Communication', level: 85 },
      { name: 'Analytical Thinking', level: 90 },
      { name: 'Time Management', level: 85 }
    ]
  },
  {
    title: 'Languages',
    icon: <FiGlobe className="skill-icon" />,
    skills: [
      { name: 'English', level: 90 },
      { name: 'Hindi', level: 85 },
      { name: 'Bengali', level: 95 }
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5 }
  }
};

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          My Skills
        </motion.h2>

        <motion.div 
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skillCategories.map((category, index) => (
            <motion.div key={index} className="skill-category-card" variants={itemVariants}>
              <div className="skill-header">
                {category.icon}
                <h3>{category.title}</h3>
              </div>
              
              <div className="skill-list">
                {category.skills.map((skill, idx) => (
                  <div key={idx} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-bg">
                      <motion.div 
                        className="skill-bar-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
