import React from 'react';
import { Link } from 'react-router-dom';
import './CourseCard.css';

const CourseCard = ({ course }) => {
  return (
    <div className="course-card">
      <div className="course-header">
        <div className="course-category">{course.category}</div>
        <div className="course-rating">
          ⭐ {course.rating} <span className="rating-count">({course.students})</span>
        </div>
      </div>
      
      <div className="course-content">
        <h3 className="course-title">{course.title}</h3>
        <p className="course-description">{course.description}</p>
        
        <div className="course-meta">
          <span className="meta-item">⏱️ {course.duration}</span>
          <span className="meta-item">📊 {course.level}</span>
          <span className="meta-item">👨‍🎓 {course.students} estudiantes</span>
        </div>
        
        {course.features && course.features.length > 0 && (
          <div className="course-features">
            {course.features.slice(0, 3).map((feature, index) => (
              <div key={index} className="feature">
                ✓ {feature}
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="course-footer">
        <div className="course-price">
          <span className="price-amount">{course.price}</span>
          <span className="price-note">Pago único</span>
        </div>
        <Link to={`/course/${course.id}`} className="view-course-btn">
          Ver Curso
        </Link>
      </div>
    </div>
  );
};

export default CourseCard;