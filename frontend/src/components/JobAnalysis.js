import React, { useState } from 'react';
import axios from 'axios';

const JobAnalysis = ({ token }) => {
  const [text, setText] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [results, setResults] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        '/api/job/analyze',
        { text, companyName, jobTitle },
        {
          headers: {
            'x-auth-token': token,
          },
        }
      );
      setResults(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">
      <h2>Analyze Job Description</h2>
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label>Company Name</label>
          <input
            type="text"
            className="form-control"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Job Title</label>
          <input
            type="text"
            className="form-control"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Job Description</label>
          <textarea
            className="form-control"
            rows="10"
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
          ></textarea>
        </div>
        <button type="submit" className="btn btn-primary">Analyze</button>
      </form>
      {results && (
        <div>
          <h3>Analysis Results</h3>
          <pre>{JSON.stringify(results, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default JobAnalysis;
