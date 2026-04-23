import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiAward } from 'react-icons/fi';
import './Education.css';

const educationData = [
  {
    id: 1,
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'RCC Institute of Information Technology (Affiliated to MAKAUT)',
    year: '2022-2026',
    description: 'Current CGPA: 8.11 / 10 (up to 7th semester). Focusing on core computer science subjects including Data Structures, Algorithms, DBMS, and Object-Oriented Programming.'
  },
  {
    id: 2,
    degree: 'Higher Secondary (12th) – WBCHSE',
    institution: 'West Bengal Council of Higher Secondary Education',
    year: '2022 | 87.2%',
    description: 'Studied Science stream with Mathematics, Physics, and Chemistry. Developed strong analytical and mathematical foundation.'
  },
  {
    id: 3,
    degree: 'Secondary (10th) – WBBSE',
    institution: 'West Bengal Board of Secondary Education',
    year: '2020 | 90.57%',
    description: 'Completed basic education with high academic distinction. Participated in various extracurricular activities.'
  }
];

const Education = () => {
  return (
    <section id="education" className="section bg-alt">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Education Journey
        </motion.h2>

        <div className="timeline">
          {educationData.map((item, index) => (
            <motion.div 
              key={item.id} 
              className="timeline-item"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="timeline-dot"></div>
              <div className="timeline-content card">
                <div className="timeline-header">
                  <div className="timeline-icon-wrap">
                    {index === 0 ? <FiBookOpen className="timeline-icon" /> : <FiAward className="timeline-icon" />}
                  </div>
                  <div>
                    <h3 className="timeline-degree">{item.degree}</h3>
                    <p className="timeline-institution">{item.institution}</p>
                  </div>
                </div>
                <div className="timeline-year gradient-text">{item.year}</div>
                <p className="timeline-description">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
