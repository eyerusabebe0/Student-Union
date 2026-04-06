import React from 'react';
import Header from '../component/Header';
import '../App.css';
function Home() {
  return (
    <div className='home'>

      <main>
      
      <h1>Bahir Dar University</h1>
       <img src="https://i.pinimg.com/736x/98/72/36/9872362dd2fdf78fab5920113f252ccb.jpg" className='bdu' alt='BDU'/>
       <p className='caption'>Bahir Dar University Status Of Wisdom</p>
      
    <p>
      Bahir Dar University (BDU) is a leading public university in Ethiopia, known for its 
      quality education,<br/>
       research programs, and vibrant student community.<br/>
       The university 
      offers a wide range of undergraduate and postgraduate programs across various <br/>
      fields 
      of study and emphasizes innovation, technology, and community engagement.
    </p>
  


    <h2>Bahir Dar University Student Union</h2>
    <p>
      The Student Union at Bahir Dar University represents the interests of all students, 
      organizes campus events,<br/>
       provides guidance and support, and promotes active 
      participation in university governance. <br/>
      It serves as a bridge between students and 
      the university administration, ensuring that student voices are<br/>
       heard and considered 
      in decision-making processes.
    </p>


    <h2>Voting for Candidates</h2>
    <p>
      This platform allows students to review and vote for their preferred Student Union 
      candidates. <br/>
      It is designed to facilitate fair and transparent elections, enabling 
      students to select leaders<br/>
       who will represent their interests and contribute to 
      enhancing campus life and student welfare.
    </p>
    <hr/>
 </main>

<div className="more-section">
  <h2 className="more-title">Other BDU-Related Official Pages</h2>

  <div className="more-grid">

    <a href="https://studentportal.bdu.edu.et/Account/Login" target="_blank" rel="noreferrer" className="more-card">
      Online Application Portal
    </a>

    <a href="https://lms.bdu.edu.et/" target="_blank" rel="noreferrer" className="more-card">
      Learning Management System
    </a>

    <a href="https://www.bdu.edu.et/bit/" target="_blank" rel="noreferrer" className="more-card">
      Institute of Technology
    </a>

    <a href="https://eitex.bdu.edu.et/" target="_blank" rel="noreferrer" className="more-card">
      EITEX
    </a>

  </div>
</div>
    </div>
  );
}

export default Home;
