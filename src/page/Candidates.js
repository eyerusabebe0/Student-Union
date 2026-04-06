import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Candidates() {
  const navigate = useNavigate();

  const handleChange = (e) => {
    const value = e.target.value;

    if (value) {
      navigate(`/candidate/${value}`);
    }
  };

  return (
    <div className="candidates-page">
      <div className="candidates-card">
        <h2 className="candidates-title">Select Candidate</h2>

        <select className="candidates-select" onChange={handleChange}>
          <option value="">-- Choose Candidate --</option>

          <optgroup label="Candidate for President">
            <option value="p1">Candidate 1</option>
            <option value="p2">Candidate 2</option>
            
          </optgroup>

          <optgroup label="Candidate for Vice President">
            <option value="vp1">Candidate 1</option>
            <option value="vp2">Candidate 2</option>
            
          </optgroup>
        </select>
      </div>
    </div>
  );
}

export default Candidates;