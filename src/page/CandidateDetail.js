import React from "react";
import { useParams } from "react-router-dom";
import Candidate1 from "./Candidate1";
import Candidate2 from "./Candidate2";
import Candidate3 from "./Candidate3";
import Candidate4 from "./Candidate4";

function CandidateDetail() {
  const { id } = useParams();

 
   const renderCandidate = () => {
  switch (id) {
    // President
    case "p1":
      return <Candidate1 />;
    case "p2":
      return <Candidate2 />;

    // Vice President
    case "vp1":
      return <Candidate3 />;
    case "vp2":
      return <Candidate4 />;

    default:
      return <h2>Candidate not found</h2>;
  }
};

  return (
    <div style={{ padding: "40px" }}>
      <h1>Candidate Page</h1>
      <p>You selected: {id}</p>

      {renderCandidate()}
    </div>
  );
}

export default CandidateDetail;