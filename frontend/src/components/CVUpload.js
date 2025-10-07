import React, { useState } from 'react';
import axios from 'axios';

const CVUpload = ({ token }) => {
  const [file, setFile] = useState('');
  const [results, setResults] = useState(null);

  const onFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await axios.post('/api/cv/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'x-auth-token': token,
        },
      });
      setResults(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">
      <h2>Upload CV</h2>
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <input type="file" className="form-control-file" onChange={onFileChange} />
        </div>
        <button type="submit" className="btn btn-primary">Upload</button>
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

export default CVUpload;
