import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container">
      <h2>Home</h2>
      <p>Welcome to the AI CV Assistant!</p>
      <div className="list-group">
        <Link to="/cv-upload" className="list-group-item list-group-item-action">
          Upload CV
        </Link>
        <Link to="/job-analysis" className="list-group-item list-group-item-action">
          Analyze Job Description
        </Link>
      </div>
    </div>
  );
};

export default Home;
