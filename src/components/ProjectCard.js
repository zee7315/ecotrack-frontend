import React from 'react';

const ProjectCard = (props) => {
  return (
    <section className="idea">
      <h1>{props.title}</h1>
      <p><strong>Problem Statement:</strong> {props.problem}</p>

      <p id="highlight"><strong>Goal:</strong> {props.goal}</p>

      <h2>Key Features</h2>
      <ul>
        {props.features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectCard;