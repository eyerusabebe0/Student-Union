import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function VicePresident() {
  const [count3, setCount3] = useState(() => {
    const saved = localStorage.getItem("vp_vote3");
    return saved ? parseInt(saved, 10) : 0;
  });

  const [count4, setCount4] = useState(() => {
    const saved = localStorage.getItem("vp_vote4");
    return saved ? parseInt(saved, 10) : 0;
  });

  const [voted, setVoted] = useState(() => {
    return localStorage.getItem("vp_voted") === "true";
  });

  useEffect(() => {
    localStorage.setItem("vp_vote3", count3);
  }, [count3]);

  useEffect(() => {
    localStorage.setItem("vp_vote4", count4);
  }, [count4]);

  const handleVote = (candidate) => {
    if (voted) return;

    if (candidate === 3) setCount3((prev) => prev + 1);
    if (candidate === 4) setCount4((prev) => prev + 1);

    localStorage.setItem("vp_voted", "true");
    setVoted(true);
  };

  // ✅ Cancel vote
  const cancelVote = () => {
    if (!voted) return;

    setVoted(false);
    localStorage.removeItem("vp_voted");

    if (count3 > 0) setCount3(count3 - 1);
    if (count4 > 0) setCount4(count4 - 1);
  };

  return (
    <div className="vote">
      <main>
        <div className="candidate-card">
          <Link to="/candidate3" className="cd-link">
            <img src="https://www.chiwinmould.com/static/upload/image/20210716/1626407017762725.jpg" />
            <p><b>Selam Kassahun</b><br />4th year Computer Science Student</p>
          </Link>

          <button onClick={() => handleVote(3)} disabled={voted}>
            Vote
          </button>

          <button onClick={cancelVote} disabled={!voted}>
            ❌ Cancel
          </button>

          <span>{count3}</span>
        </div>

        <div className="candidate-card">
          <Link to="/candidate4" className="cd-link">
            <img src="https://research.surgery.cuhk.edu.hk/lizhengrobotics/wp-content/uploads/2024/09/RAY-LAU-scaled.jpg" />
            <p><b>Alemu Taye</b><br />4th year Mechanical Engineering Student</p>
          </Link>

          <button onClick={() => handleVote(4)} disabled={voted}>
            Vote
          </button>

          <button onClick={cancelVote} disabled={!voted}>
            ❌ Cancel
          </button>

          <span>{count4}</span>
        </div>
      </main>
    </div>
  );
}

export default VicePresident;