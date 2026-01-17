import React, { useState } from 'react';
import CourseCard from '../components/CourseCard';
import './Courses.css';

const Courses = () => {
  const [filter, setFilter] = useState('all');
  
  // Datos de ejemplo para todos los cursos
  const allCourses = [
    {
      id: 1,
      title: "Conviértete en QA Tester Profesional",
      description: "Aprende testing manual y automation con herramientas actuales del mercado.",
      category: "QA Testing",
      price: "$99.99",
      rating: 4.8,
      students: 1245,
      duration: "8 semanas",
      level: "Principiante",
      featured: true
    },
    // Agrega más cursos aquí...
  ];

  const categories = [
    { id: 'all', name: 'Todos los cursos' },
    { id: 'qa', name: 'QA Testing' },
    { id: 'web', name: 'Desarrollo Web' },
    { id: 'data', name: 'Data Science' },
    { id: 'mobile', name: 'Desarrollo Móvil' },
    { id: 'cloud', name: 'Cloud Computing' },
    { id: 'design', name: 'UX/UI Design' }
  ];

  const filteredCourses = filter === 'all' 
    ? allCourses 
    : allCourses.filter(course => course.category.toLowerCase().includes(filter));

  return (
    <div className="courses-page">
      <div className="courses-hero">
        <div className="container">
          <h1>Nuestros Cursos</h1>
          <p>Descubre tu próximo paso en el mundo tech</p>
        </div>
      </div>

      <div className="container">
        <div className="courses-content">
          {/* Filtros */}
          <div className="filters-section">
            <div className="category-filters">
              {categories.map(category => (
                <button
                  key={category.id}
                  className={`category-btn ${filter === category.id ? 'active' : ''}`}
                  onClick={() => setFilter(category.id)}
                >
                  {category.name}
                </button>
              ))}
            </div>

            <div className="search-section">
              <input
                type="text"
                placeholder="Buscar cursos..."
                className="search-input"
              />
              <button className="search-btn">🔍</button>
            </div>
          </div>

          {/* Grid de cursos */}
          <div className="all-courses-grid">
            {filteredCourses.length > 0 ? (
              filteredCourses.map(course => (
                <CourseCard key={course.id} course={course} />
              ))
            ) : (
              <div className="no-courses">
                <h3>No hay cursos en esta categoría</h3>
                <p>Prueba con otra categoría o vuelve más tarde</p>
              </div>
            )}
          </div>

          {/* Estadísticas */}
          <div className="stats-section">
            <div className="stat-card">
              <h3>5000+</h3>
              <p>Estudiantes graduados</p>
            </div>
            <div className="stat-card">
              <h3>50+</h3>
              <p>Cursos disponibles</p>
            </div>
            <div className="stat-card">
              <h3>98%</h3>
              <p>Satisfacción estudiantil</p>
            </div>
            <div className="stat-card">
              <h3>24/7</h3>
              <p>Soporte disponible</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Courses;