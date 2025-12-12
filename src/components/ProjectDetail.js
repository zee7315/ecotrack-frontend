import React from 'react';
import { useParams, Link } from 'react-router-dom';

const ProjectDetail = ({ projects }) => {
  // Get project ID from URL parameters
  const { id } = useParams();
  
  // Find the project with matching ID
  const project = projects.find(p => p.id === parseInt(id));

  // If project not found, show error message
  if (!project) {
    return (
      <section className="project-detail">
        <h2>Project Not Found</h2>
        <p>The project you're looking for doesn't exist.</p>
        <Link to="/" className="btn">Back to Home</Link>
      </section>
    );
  }

  return (
    <section className="project-detail">
      <Link to="/" className="back-link">← Back to Projects</Link>
      
      <div className="detail-header">
        <h1>{project.title}</h1>
        <span className={`status-badge status-${project.status.toLowerCase().replace(' ', '-')}`}>
          {project.status}
        </span>
      </div>
      
      <div className="detail-content">
        <p><strong>Description:</strong> {project.description}</p>
        <p><strong>Project ID:</strong> {project.id}</p>
        
        <div className="project-meta">
          <h3>Project Details</h3>
          <p>This project is part of the EcoTrack initiative to promote environmental awareness and sustainability through technology.</p>
        </div>
      </div>
      
      <div className="action-buttons">
        <Link to="/" className="btn">Back to All Projects</Link>
      </div>
    </section>
  );
};

export default ProjectDetail;