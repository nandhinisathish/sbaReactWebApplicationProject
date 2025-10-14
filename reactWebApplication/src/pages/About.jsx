import React from 'react';

function About() {
  return (
    <div className="page about">
      <h1>About This App</h1>
      <p>
        <strong>Weather Finder</strong> is a simple React application that lets users search for real-time weather information using the OpenWeatherMap API.
      </p>
      <p>
        This project was built to practice using:
        <ul>
          <li>React functional components</li>
          <li>React Router for multiple pages</li>
          <li>State management with <code>useState</code></li>
          <li>Side effects with <code>useEffect</code></li>
          <li>Fetching data from a public API</li>
        </ul>
      </p>
      <p>Made using React, Javascript, HTML, CSS.</p>
    </div>
  );
}

export default About;