import React from 'react';

const Footer = (props) => {
  return (
    <footer>
      <p>&copy; 2025 EcoTrack | Designed by {props.designer}</p>
    </footer>
  );
};

export default Footer;