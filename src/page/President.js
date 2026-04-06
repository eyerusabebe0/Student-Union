import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function President() {
  const [count1, setCount1] = useState(() => {
    const saved = localStorage.getItem("president_vote1");
    return saved ? parseInt(saved, 10) : 0;
  });

  const [count2, setCount2] = useState(() => {
    const saved = localStorage.getItem("president_vote2");
    return saved ? parseInt(saved, 10) : 0;
  });

  const [voted, setVoted] = useState(() => {
    return localStorage.getItem("president_voted") === "true";
  });

  useEffect(() => {
    localStorage.setItem("president_vote1", count1);
  }, [count1]);

  useEffect(() => {
    localStorage.setItem("president_vote2", count2);
  }, [count2]);

  const handleVote = (candidate) => {
    if (voted) return;

    if (candidate === 1) setCount1((prev) => prev + 1);
    if (candidate === 2) setCount2((prev) => prev + 1);

    localStorage.setItem("president_voted", "true");
    setVoted(true);
  };

  // ✅ Cancel vote
  const cancelVote = () => {
    if (!voted) return;

    setVoted(false);
    localStorage.removeItem("president_voted");

    // simple undo (optional refinement possible)
    if (count1 > 0) setCount1(count1 - 1);
    if (count2 > 0) setCount2(count2 - 1);
  };

  return (
    <div className="vote">
      <main>
        <div className="candidate-card">
          <Link to="/candidate1" className="cd-link">
            <img src="https://i.pinimg.com/originals/99/8f/41/998f41fc4c63e69c06b99a6e03629815.jpg" />
            <p><b>Saron Abebe</b><br />4th year SE Student</p>
          </Link>

          <button onClick={() => handleVote(1)} disabled={voted}>
            Vote
          </button>

          <button onClick={cancelVote} disabled={!voted}>
            ❌ Cancel
          </button>

          <span>{count1}</span>
        </div>

        <div className="candidate-card">
          <Link to="/candidate2" className="cd-link">
            <img src="https://i.pinimg.com/originals/b4/cb/d6/b4cbd639a71db86edfdfbbc57a85961a.jpg" />
            <p><b>Yonas Teka</b><br />5th year Electrical Engineering Student</p>
          </Link>

          <button onClick={() => handleVote(2)} disabled={voted}>
            Vote
          </button>

          <button onClick={cancelVote} disabled={!voted}>
            ❌ Cancel
          </button>

          <span>{count2}</span>
        </div>
      </main>
    </div>
  );
}

export default President;