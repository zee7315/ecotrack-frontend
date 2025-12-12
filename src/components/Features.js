import React from 'react';
import { Link } from 'react-router-dom';

const Features = () => {
  const features = [
    {
      icon: '🌿',
      title: 'Carbon Footprint Tracker',
      description: 'Monitor your daily environmental impact with real-time analytics and personalized insights.',
      color: '#2e8b57'
    },
    {
      icon: '📊',
      title: 'Eco Analytics Dashboard',
      description: 'Visualize your sustainability journey with interactive charts and progress metrics.',
      color: '#4a90e2'
    },
    {
      icon: '🌍',
      title: 'Community Challenges',
      description: 'Join global sustainability missions and compete with friends to reduce your carbon footprint.',
      color: '#ff6b6b'
    },
    {
      icon: '🏆',
      title: 'Green Rewards System',
      description: 'Earn points and badges for eco-friendly actions and unlock exclusive rewards.',
      color: '#ffa726'
    },
    {
      icon: '💡',
      title: 'Smart Tips & Insights',
      description: 'Receive personalized recommendations to improve your environmental impact.',
      color: '#9c27b0'
    },
    {
      icon: '📱',
      title: 'Mobile Companion',
      description: 'Track your progress on-the-go with our intuitive mobile application.',
      color: '#26c6da'
    }
  ];

  return (
    <div className="features-page">
      <div className="features-hero">
        <div className="hero-content">
          <h1>Powerful Features for a Sustainable Future</h1>
          <p>Discover how EcoTrack helps you make meaningful changes with cutting-edge technology</p>
        </div>
      </div>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div 
            key={index} 
            className="feature-card"
            style={{ '--accent-color': feature.color }}
          >
            <div className="feature-icon" style={{ backgroundColor: `${feature.color}20` }}>
              <span className="icon">{feature.icon}</span>
            </div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
            <div className="feature-arrow">→</div>
          </div>
        ))}
      </div>

      <div className="features-cta">
        <div className="cta-content">
          <h2>Ready to Start Your Eco Journey?</h2>
          <p>Join thousands of users already making a difference with EcoTrack</p>
          <div className="cta-buttons">
            <Link to="/" className="btn btn-primary">Get Started</Link>
            <Link to="/contact" className="btn btn-outline">Learn More</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;