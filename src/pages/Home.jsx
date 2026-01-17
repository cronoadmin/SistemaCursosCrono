import React from 'react';
import { useAuth } from '../context/AuthContext';
import HeroSection from '../components/HeroSection';
import CourseCard from '../components/CourseCard';
import './Home.css';

const Home = () => {
  const { user } = useAuth();

  // Datos de ejemplo para cursos destacados
  const featuredCourses = [
    {
      id: 1,
      title: "Conviértete en QA Tester Profesional",
      description: "Aprende testing manual y automation con herramientas actuales del mercado.",
      stats: "+80% de nuestros egresados aplican exitosamente a trabajos de QA.",
      category: "QA Testing",
      price: "$99.99",
      rating: 4.8,
      students: 1245,
      duration: "8 semanas",
      level: "Principiante",
      features: [
        "Certificado de finalización",
        "Clases online en vivo",
        "Material descargable"
      ]
    },
    {
      id: 2,
      title: "Desarrollo Web Full Stack",
      description: "Aprende HTML, CSS, JavaScript, React, Node.js y más.",
      category: "Desarrollo Web",
      price: "$129.99",
      rating: 4.9,
      students: 2541,
      duration: "12 semanas",
      level: "Intermedio",
      features: [
        "Proyectos reales",
        "Mentorías personalizadas",
        "Portafolio profesional"
      ]
    },
    {
      id: 3,
      title: "Data Science para Negocios",
      description: "Domina Python, análisis de datos y machine learning aplicado.",
      category: "Data Science",
      price: "$149.99",
      rating: 4.7,
      students: 987,
      duration: "10 semanas",
      level: "Avanzado",
      features: [
        "Caso de estudio real",
        "Certificación internacional",
        "Acceso a datasets"
      ]
    }
  ];

  return (
    <div className="home-page">
      {/* Sección Hero */}
      <HeroSection />
      
      {/* Bienvenida personalizada */}
      <section className="welcome-section">
        <div className="container">
          <h2>¡Bienvenido, {user?.name || 'Estudiante'}!</h2>
          <p>Continúa tu viaje de aprendizaje o explora nuevos cursos.</p>
        </div>
      </section>

      {/* Cursos destacados */}
      <section className="featured-courses">
        <div className="container">
          <div className="section-header">
            <h2>Cursos Destacados</h2>
            <p>Los cursos más populares entre nuestra comunidad</p>
          </div>
          
          <div className="courses-grid">
            {featuredCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Características principales */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>100% Práctico</h3>
              <p>Aprende haciendo con proyectos reales y casos de estudio.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">👨‍🏫</div>
              <h3>0 Experiencia Requerida</h3>
              <p>Comienza desde cero, nuestros cursos están diseñados para todos.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">💻</div>
              <h3>100% Online</h3>
              <p>Aprende desde cualquier lugar y a tu propio ritmo.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3>Acceso de por vida</h3>
              <p>Accede al contenido actualizado para siempre después de comprar.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Nuestras especialidades */}
      <section className="specialties-section">
        <div className="container">
          <div className="section-header">
            <h2>Nuestras Especialidades</h2>
            <p>Elige tu camino en el mundo tech</p>
          </div>
          
          <div className="specialties-grid">
            <div className="specialty-card">
              <h3>🛡️ QA Testing</h3>
              <p>Testing manual y automation, Selenium, Postman, JIRA</p>
              <span className="course-count">12 Cursos</span>
            </div>
            
            <div className="specialty-card">
              <h3>💻 Desarrollo Web</h3>
              <p>Frontend, Backend, Full Stack, React, Node.js, MongoDB</p>
              <span className="course-count">18 Cursos</span>
            </div>
            
            <div className="specialty-card">
              <h3>📊 Data Science</h3>
              <p>Python, Pandas, Machine Learning, Power BI, SQL</p>
              <span className="course-count">10 Cursos</span>
            </div>
            
            <div className="specialty-card">
              <h3>📱 Desarrollo Móvil</h3>
              <p>React Native, Flutter, iOS, Android, Kotlin, Swift</p>
              <span className="course-count">8 Cursos</span>
            </div>
            
            <div className="specialty-card">
              <h3>☁️ Cloud Computing</h3>
              <p>AWS, Azure, Google Cloud, Docker, Kubernetes</p>
              <span className="course-count">15 Cursos</span>
            </div>
            
            <div className="specialty-card">
              <h3>🎨 UX/UI Design</h3>
              <p>Figma, Adobe XD, Research, Prototyping, Design Systems</p>
              <span className="course-count">9 Cursos</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>Lo que dicen nuestros estudiantes</h2>
            <p>Historias reales de transformación profesional</p>
          </div>
          
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"El curso de QA Testing me ayudó a conseguir mi primer trabajo en tecnología. La metodología práctica es increíble."</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">M</div>
                <div className="author-info">
                  <h4>María González</h4>
                  <span>QA Engineer en TechSolutions</span>
                </div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"De contador a desarrollador web en 6 meses. Los proyectos reales me dieron la confianza para cambiar de carrera."</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">C</div>
                <div className="author-info">
                  <h4>Carlos Rodríguez</h4>
                  <span>Frontend Developer en StartupXYZ</span>
                </div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"La mejor inversión de mi vida. Ahora trabajo remoto desde casa ganando 3 veces más que en mi antiguo trabajo."</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">A</div>
                <div className="author-info">
                  <h4>Ana Martínez</h4>
                  <span>Data Scientist en DataCorp</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;