import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiAward } from 'react-icons/fi';
import './Experience.css';

const Experience = () => {
  return (
    <section id="experience" className="section bg-alt">
      <div className="container">
        <div className="experience-container">
          <div className="experience-section">
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Experience
            </motion.h2>

            <motion.div 
              className="experience-card"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="exp-header">
                <div className="exp-icon">
                  <FiBriefcase />
                </div>
                <div>
                  <h3 className="exp-title">Frontend Web Development Intern</h3>
                  <h4 className="exp-company">Edunet Foundation – IBM SkillsBuild AICTE</h4>
                </div>
              </div>
              <div className="exp-duration gradient-text">6 Weeks</div>
              <p className="exp-description">
                Completed a 6-week internship in front-end web development using HTML, CSS, JavaScript, and responsive design; contributed to project tasks and improved practical web development skills.
              </p>
            </motion.div>
          </div>

          <div className="certifications-section">
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Certifications
            </motion.h2>

            <div className="certifications-grid">
              <motion.div 
                className="cert-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <FiAward className="cert-icon" />
                <h3 className="cert-title">Java OOP</h3>
                <p className="cert-issuer">Udemy</p>
              </motion.div>

              <motion.div 
                className="cert-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <FiAward className="cert-icon" />
                <h3 className="cert-title">AI for Entrepreneurship</h3>
                <p className="cert-issuer">Intel India</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
