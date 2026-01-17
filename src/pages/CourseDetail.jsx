import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import './CourseDetail.css';

const CourseDetail = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');

  // Datos del curso (simulados)
  const course = {
    id: 1,
    title: "Conviértete en QA Tester Profesional",
    description: "Aprende testing manual y automation con herramientas actuales del mercado. Más del 80% de nuestros egresados aplican exitosamente a trabajos de QA.",
    instructor: {
      name: "Carlos Mendoza",
      title: "QA Lead en TechCompany",
      experience: "10+ años en testing",
      students: 5000,
      rating: 4.9
    },
    price: "$99.99",
    rating: 4.8,
    students: 1245,
    duration: "8 semanas",
    level: "Principiante",
    features: [
      "Certificado de finalización",
      "Clases online en vivo con expertos",
      "Materiales de estudio descargables",
      "Acceso de por vida al contenido",
      "Proyectos prácticos reales",
      "Soporte en comunidad privada"
    ],
    modules: [
      { title: "Introducción al QA Testing", duration: "2 horas", lessons: 5 },
      { title: "Testing Manual", duration: "10 horas", lessons: 15 },
      { title: "Automatización con Selenium", duration: "12 horas", lessons: 20 },
      { title: "Testing de APIs con Postman", duration: "8 horas", lessons: 12 },
      { title: "Integración Continua", duration: "6 horas", lessons: 8 },
      { title: "Proyecto Final", duration: "15 horas", lessons: 1 }
    ]
  };

  return (
    <div className="course-detail-page">
      {/* Header del curso */}
      <div className="course-header">
        <div className="container">
          <div className="course-breadcrumb">
            <a href="/courses">Cursos</a> / <span>{course.title}</span>
          </div>
          
          <div className="course-header-content">
            <div className="course-info">
              <span className="course-category">QA Testing</span>
              <h1>{course.title}</h1>
              <p className="course-description">{course.description}</p>
              
              <div className="course-meta">
                <div className="meta-item">
                  <span className="meta-label">⭐ {course.rating}</span>
                  <span className="meta-text">({course.students} estudiantes)</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">⏱️</span>
                  <span className="meta-text">{course.duration}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">📊</span>
                  <span className="meta-text">{course.level}</span>
                </div>
              </div>
            </div>
            
            <div className="course-purchase">
              <div className="price-card">
                <div className="price">{course.price}</div>
                <div className="price-note">Pago único, acceso de por vida</div>
                
                <button className="btn-primary enroll-btn">
                  🛒 Inscribirse ahora
                </button>
                
                <div className="guarantee">
                  <span>✅ 30 días de garantía de devolución</span>
                </div>
                
                <div className="features-list">
                  {course.features.slice(0, 4).map((feature, index) => (
                    <div key={index} className="feature-item">
                      <span>✓</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="course-content">
          {/* Tabs de navegación */}
          <div className="course-tabs">
            <button 
              className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Descripción
            </button>
            <button 
              className={`tab-btn ${activeTab === 'curriculum' ? 'active' : ''}`}
              onClick={() => setActiveTab('curriculum')}
            >
              Temario
            </button>
            <button 
              className={`tab-btn ${activeTab === 'instructor' ? 'active' : ''}`}
              onClick={() => setActiveTab('instructor')}
            >
              Instructor
            </button>
            <button 
              className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              Reseñas
            </button>
          </div>

          {/* Contenido de los tabs */}
          <div className="tab-content">
            {activeTab === 'overview' && (
              <div className="overview-content">
                <h2>Lo que aprenderás</h2>
                <div className="learning-points">
                  <div className="learning-column">
                    <div className="learning-item">✓ Testing manual de aplicaciones web</div>
                    <div className="learning-item">✓ Automatización con Selenium WebDriver</div>
                    <div className="learning-item">✓ Testing de APIs con Postman</div>
                  </div>
                  <div className="learning-column">
                    <div className="learning-item">✓ Gestión de bugs con JIRA</div>
                    <div className="learning-item">✓ Pruebas en pipelines de CI/CD</div>
                    <div className="learning-item">✓ Creación de reportes profesionales</div>
                  </div>
                </div>

                <h2>Características del curso</h2>
                <div className="all-features">
                  {course.features.map((feature, index) => (
                    <div key={index} className="detailed-feature">
                      <span>✅</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'curriculum' && (
              <div className="curriculum-content">
                <h2>Temario del curso</h2>
                <div className="modules-list">
                  {course.modules.map((module, index) => (
                    <div key={index} className="module-card">
                      <div className="module-header">
                        <div className="module-number">Módulo {index + 1}</div>
                        <h3>{module.title}</h3>
                      </div>
                      <div className="module-info">
                        <span>⏱️ {module.duration}</span>
                        <span>📚 {module.lessons} lecciones</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'instructor' && (
              <div className="instructor-content">
                <div className="instructor-card">
                  <div className="instructor-avatar">CM</div>
                  <div className="instructor-info">
                    <h2>{course.instructor.name}</h2>
                    <p className="instructor-title">{course.instructor.title}</p>
                    <p className="instructor-experience">{course.instructor.experience}</p>
                    
                    <div className="instructor-stats">
                      <div className="stat">
                        <span className="stat-value">⭐ {course.instructor.rating}</span>
                        <span className="stat-label">Rating</span>
                      </div>
                      <div className="stat">
                        <span className="stat-value">👨‍🎓 {course.instructor.students}</span>
                        <span className="stat-label">Estudiantes</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="reviews-content">
                <h2>Reseñas de estudiantes</h2>
                <div className="reviews-stats">
                  <div className="average-rating">
                    <span className="rating-number">{course.rating}</span>
                    <span className="rating-stars">⭐⭐⭐⭐⭐</span>
                    <span className="rating-count">({course.students} reseñas)</span>
                  </div>
                </div>
                
                <div className="reviews-list">
                  <div className="review-card">
                    <div className="review-header">
                      <div className="reviewer-avatar">A</div>
                      <div className="reviewer-info">
                        <h4>Ana López</h4>
                        <span>⭐⭐⭐⭐⭐</span>
                      </div>
                    </div>
                    <p className="review-text">"Excelente curso! Conseguí trabajo como QA Junior después de completarlo."</p>
                  </div>
                  
                  <div className="review-card">
                    <div className="review-header">
                      <div className="reviewer-avatar">J</div>
                      <div className="reviewer-info">
                        <h4>Juan Pérez</h4>
                        <span>⭐⭐⭐⭐⭐</span>
                      </div>
                    </div>
                    <p className="review-text">"Los proyectos prácticos son exactamente lo que necesitaba para mi portafolio."</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;