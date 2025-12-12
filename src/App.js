import './App.css';
import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import ProjectList from './components/ProjectList';
import ProjectForm from './components/ProjectForm';
import ProjectDetail from './components/ProjectDetail';
import Features from './components/Features';    // Add this import
import Contact from './components/Contact';      // Add this import
import Footer from './components/Footer';

function App() {
  const [projects, setProjects] = useState([]);

  const handleProjectCreated = (newProject) => {
    setProjects(prevProjects => [newProject, ...prevProjects]);
  };

  return (
    <Router>
      <div className="App">
        <Header title="EcoTrack" />
        <main>
          <Routes>
            <Route path="/" element={
              <>
                <section className="hero">
                  <article>
                    <h1>Welcome to <span>EcoTrack</span></h1>
                    <p>Track your environmental impact and take action toward a greener planet.</p>
                  </article>
                </section>

                <section className="intro">
                  <article>
                    <h2>Why Choose EcoTrack?</h2>
                    <p>Monitor your carbon footprint and develop sustainable habits with our integrated platform.</p>
                  </article>
                </section>

                {/* Project Form */}
                <ProjectForm onProjectCreated={handleProjectCreated} />

                {/* Project List */}
                <ProjectList />
              </>
            } />
            
            <Route path="/project/:id" element={<ProjectDetail />} />
            <Route path="/projects" element={<ProjectList />} />
            
            {/* ADD THESE ROUTES */}
            <Route path="/features" element={<Features />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer designer="Josh Zechariah" />
      </div>
    </Router>
  );
}

export default App;