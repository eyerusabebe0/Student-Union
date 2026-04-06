import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function Vote() {
  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [department, setDepartment] = useState("");

  const [errors, setErrors] = useState({});
  const [shownMain, setMainShown] = useState(false);
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const [hasVotedPresident, setHasVotedPresident] = useState(() => {
    return localStorage.getItem("president_voted") === "true";
  });

  const [hasVotedVice, setHasVotedVice] = useState(() => {
    return localStorage.getItem("vice_voted") === "true";
  });

  const [count1, setCount1] = useState(() => parseInt(localStorage.getItem("voteCount1")) || 0);
  const [count2, setCount2] = useState(() => parseInt(localStorage.getItem("voteCount2")) || 0);
  const [count3, setCount3] = useState(() => parseInt(localStorage.getItem("voteCount3")) || 0);
  const [count4, setCount4] = useState(() => parseInt(localStorage.getItem("voteCount4")) || 0);

  // ✅ Save counts
  useEffect(() => {
    localStorage.setItem("voteCount1", count1);
  }, [count1]);

  useEffect(() => {
    localStorage.setItem("voteCount2", count2);
  }, [count2]);

  useEffect(() => {
    localStorage.setItem("voteCount3", count3);
  }, [count3]);

  useEffect(() => {
    localStorage.setItem("voteCount4", count4);
  }, [count4]);

  // ✅ VOTE handlers
  const voteCandidate1 = () => {
    if (hasVotedPresident) return;
    setCount1((prev) => prev + 1);
    setHasVotedPresident(true);
    localStorage.setItem("president_voted", "true");
  };

  const voteCandidate2 = () => {
    if (hasVotedPresident) return;
    setCount2((prev) => prev + 1);
    setHasVotedPresident(true);
    localStorage.setItem("president_voted", "true");
  };

  const voteCandidate3 = () => {
    if (hasVotedVice) return;
    setCount3((prev) => prev + 1);
    setHasVotedVice(true);
    localStorage.setItem("vice_voted", "true");
  };

  const voteCandidate4 = () => {
    if (hasVotedVice) return;
    setCount4((prev) => prev + 1);
    setHasVotedVice(true);
    localStorage.setItem("vice_voted", "true");
  };

  // ❌ CANCEL / UNDO VOTE (President)
  const cancelPresidentVote = () => {
    if (!hasVotedPresident) return;

    setHasVotedPresident(false);
    localStorage.removeItem("president_voted");

    // Optionally reduce counts (simple undo logic)
    // You may refine this depending on which candidate was chosen
    if (count1 > 0) setCount1(count1 - 1);
    if (count2 > 0) setCount2(count2 - 1);
  };

  // ❌ CANCEL / UNDO VOTE (Vice)
  const cancelViceVote = () => {
    if (!hasVotedVice) return;

    setHasVotedVice(false);
    localStorage.removeItem("vice_voted");

    if (count3 > 0) setCount3(count3 - 1);
    if (count4 > 0) setCount4(count4 - 1);
  };

  return (
    <div className="vote">
      <h1>Welcome To Voting Page</h1>

      {!shownMain && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setMainShown(true);

            if (role === "president") navigate("/president");
            else if (role === "vice") navigate("/vice-president");
            else if (role === "both") navigate("/vote");
          }}
        >
          <label>Full Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} />

          <label>ID No.</label>
          <input value={id} onChange={(e) => setId(e.target.value)} />

          <label>Department</label>
          <input value={department} onChange={(e) => setDepartment(e.target.value)} />

          <label>Vote For</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="">Select Role</option>
            <option value="president">President</option>
            <option value="vice">Vice President</option>
            <option value="both">Both</option>
          </select>

          <input type="submit" value="Go to vote page" />
        </form>
      )}

      {shownMain && (
        <main>
          {/* PRESIDENT */}
          <div className="s1">
            <Link to="/candidate1" className="cd-link">
              <img src="https://i.pinimg.com/originals/99/8f/41/998f41fc4c63e69c06b99a6e03629815.jpg" />
              <p><b>Saron Abebe</b></p>
            </Link>

            <button onClick={voteCandidate1} disabled={hasVotedPresident}>
              Vote
            </button>

            <button onClick={cancelPresidentVote} disabled={!hasVotedPresident}>
              ❌ Cancel
            </button>

            <span>{count1}</span>
          </div>

          <div className="s2">
            <Link to="/candidate2" className="cd-link">
              <img src="https://i.pinimg.com/originals/b4/cb/d6/b4cbd639a71db86edfdfbbc57a85961a.jpg" />
              <p><b>Yonas Teka</b></p>
            </Link>

            <button onClick={voteCandidate2} disabled={hasVotedPresident}>
              Vote
            </button>

            <button onClick={cancelPresidentVote} disabled={!hasVotedPresident}>
              ❌ Cancel
            </button>

            <span>{count2}</span>
          </div>

          {/* VICE */}
          <div className="s3">
            <Link to="/candidate3" className="cd-link">
              <img src="https://www.chiwinmould.com/static/upload/image/20210716/1626407017762725.jpg" />
              <p><b>Selam Kassahun</b></p>
            </Link>

            <button onClick={voteCandidate3} disabled={hasVotedVice}>
              Vote
            </button>

            <button onClick={cancelViceVote} disabled={!hasVotedVice}>
              ❌ Cancel
            </button>

            <span>{count3}</span>
          </div>

          <div className="s4">
            <Link to="/candidate4" className="cd-link">
              <img src="https://research.surgery.cuhk.edu.hk/lizhengrobotics/wp-content/uploads/2024/09/RAY-LAU-scaled.jpg" />
              <p><b>Alemu Taye</b></p>
            </Link>

            <button onClick={voteCandidate4} disabled={hasVotedVice}>
              Vote
            </button>

            <button onClick={cancelViceVote} disabled={!hasVotedVice}>
              ❌ Cancel
            </button>

            <span>{count4}</span>
          </div>
        </main>
      )}
    </div>
  );
}

export default Vote;