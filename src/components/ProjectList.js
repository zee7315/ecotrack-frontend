import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchProjects, updateProject, deleteProject } from '../services/api';

const ProjectList = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch projects on component mount
  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const data = await fetchProjects();
      setProjects(data);
      setError(null);
    } catch (err) {
      setError('Failed to load projects. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Handle status change
  const handleStatusChange = async (projectId, newStatus) => {
    try {
      const updatedProject = await updateProject(projectId, { status: newStatus });
      
      // Update local state optimistically
      setProjects(prevProjects =>
        prevProjects.map(project =>
          project._id === projectId ? updatedProject : project
        )
      );
    } catch (err) {
      console.error('Error updating status:', err);
      // Reload projects to sync with server
      loadProjects();
    }
  };

  // Handle delete
  const handleDelete = async (projectId) => {
    if (!window.confirm('Are you sure you want to delete this project?')) {
      return;
    }

    try {
      await deleteProject(projectId);
      
      // Update local state optimistically
      setProjects(prevProjects =>
        prevProjects.filter(project => project._id !== projectId)
      );
    } catch (err) {
      console.error('Error deleting project:', err);
      // Reload projects to sync with server
      loadProjects();
    }
  };

  // Status options
  const statusOptions = ['Planning', 'In Progress', 'Completed', 'On Hold'];

  if (loading) {
    return (
      <section className="project-list">
        <h2>Project Logs</h2>
        <div className="loading">Loading projects...</div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="project-list">
        <h2>Project Logs</h2>
        <div className="error-message">{error}</div>
        <button onClick={loadProjects} className="btn">
          Retry
        </button>
      </section>
    );
  }

  return (
    <section className="project-list">
      <div className="project-header">
        <h2>Project Logs</h2>
        <button onClick={loadProjects} className="btn btn-refresh">
          Refresh
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="empty-state">
          <p>No projects found. Create your first project!</p>
        </div>
      ) : (
        <div className="projects-container">
          {projects.map(project => (
            <div key={project._id} className="project-item">
              <div className="project-info">
                <h3>
                  <Link to={`/project/${project._id}`} className="project-link">
                    {project.title}
                  </Link>
                </h3>
                <p className={`status status-${project.status.toLowerCase().replace(' ', '-')}`}>
                  Status: {project.status}
                </p>
                <p className="project-description">{project.description}</p>
                <p className="project-date">
                  Created: {new Date(project.createdAt).toLocaleDateString()}
                </p>
              </div>
              
              <div className="project-actions">
                {/* Status Select */}
                <select
                  value={project.status}
                  onChange={(e) => handleStatusChange(project._id, e.target.value)}
                  className="status-select"
                >
                  {statusOptions.map(option => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                
                {/* Action Buttons */}
                <div className="action-buttons">
                  <Link to={`/project/${project._id}`} className="btn btn-outline btn-sm">
                    View Details
                  </Link>
                  <button
                    onClick={() => handleDelete(project._id)}
                    className="btn btn-danger btn-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ProjectList;