import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="page home">
      <h1>Welcome to Weather Finder 🌤️</h1>
      <p>Check the current weather in any city around the world.</p>
      <Link to="/search">
        <button>Search Weather</button>
      </Link>
    </div>
  );
}

export default Home;