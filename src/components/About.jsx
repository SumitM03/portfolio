import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section bg-alt">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>
        
        <div className="about-content">
          <motion.div 
            className="about-text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p>
              I am a dedicated and aspiring Computer Science Professional with a strong foundation in software development and analytical problem-solving. Currently pursuing my B.Tech in Computer Science & Engineering at RCC Institute of Information Technology, I am passionate about building modern web applications and exploring new technologies.
            </p>
            <p>
              My journey in tech is driven by a continuous desire to learn and grow. I enjoy tackling complex challenges and transforming them into elegant, user-friendly solutions. Whether it's crafting responsive front-end interfaces or designing robust backend architectures, I am committed to writing clean, maintainable code.
            </p>
            <p>
              Beyond coding, I am a strong communicator and a team player. I believe that the best products are built through collaboration and a shared vision. I am constantly seeking opportunities to apply my skills, learn from experienced professionals, and contribute to meaningful projects.
            </p>
            <p>
              <strong>My Interests:</strong> Learning new technologies, data analysis and problem-solving, and reading about emerging IT trends.
            </p>
          </motion.div>
          
          <motion.div 
            className="about-stats"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="stat-card">
              <h3 className="stat-number gradient-text">3+</h3>
              <p className="stat-text">Projects Completed</p>
            </div>
            <div className="stat-card">
              <h3 className="stat-number gradient-text">2+</h3>
              <p className="stat-text">Certifications</p>
            </div>
            <div className="stat-card">
              <h3 className="stat-number gradient-text">1</h3>
              <p className="stat-text">Internship</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
