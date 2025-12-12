import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const contactMethods = [
    {
      icon: '📧',
      title: 'Email Us',
      detail: 'info@ecotrack.com',
      description: 'Send us an email anytime'
    },
    {
      icon: '📞',
      title: 'Call Us',
      detail: '(555) 123-ECOT',
      description: 'Mon-Fri from 9am to 6pm'
    },
    {
      icon: '📍',
      title: 'Visit Us',
      detail: 'Green Avenue, Earth City',
      description: 'Planet 1, Solar System'
    }
  ];

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <div className="hero-content">
          <h1>Get in Touch</h1>
          <p>We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h2>Let's Start a Conversation</h2>
          <p>Whether you have questions about features, need technical support, or want to partner with us, we're here to help.</p>
          
          <div className="contact-methods">
            {contactMethods.map((method, index) => (
              <div key={index} className="contact-method">
                <div className="method-icon">{method.icon}</div>
                <div className="method-details">
                  <h4>{method.title}</h4>
                  <p className="method-detail">{method.detail}</p>
                  <p className="method-description">{method.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="social-links">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <span className="social-icon">📘</span>
              <span className="social-icon">🐦</span>
              <span className="social-icon">📷</span>
              <span className="social-icon">💼</span>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send us a Message</h3>
            
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us how we can help you..."
                rows="5"
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary btn-full">
              Send Message
            </button>
          </form>
        </div>
      </div>

      <div className="back-home">
        <Link to="/" className="btn btn-outline">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
};

export default Contact;