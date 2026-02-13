import React from 'react';
import Header from '../component/Header';
import '../App.css';
function Home() {
  return (
    <div className='home'>

      <main>
      
      <h1>Bahir Dar University</h1>
       <img src='https://eduabcm.managewe.com/eduabcmweb/images/course/lg21.jpg' className='bdu' alt='BDU'/>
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

 <div className='more'>
  <h3>Other BDU-Related Official Pages</h3>

  <div className='link'>

    <div className='link1'>
 <a href='https://studentportal.bdu.edu.et/Account/Login'>
      <img src='https://www.alluniversity.info/img/uni/0/logo-6286.png ' alt='bdu logo'/> 
      <br/>
     <p> BDU Online Application Portal</p>
      </a>
      <br/>
      </div>

       <div className='link2'>
 <a href='https://lms.bdu.edu.et/?utm_source=chatgpt.com'>
      <img src='https://www.alluniversity.info/img/uni/0/logo-6286.png'alt='bdu logo'/>
      <p>BDU Learning Management System</p>
        <br/>
 </a>
 </div>

  <div className='link3'>
 <a href='https://www.bdu.edu.et/bit/?utm_source=chatgpt.com'>
      <img src='https://www.alluniversity.info/img/uni/0/logo-6286.png' alt='bdu logo'/> 
      <br/>
      <p>Bahir Dar Institute of Technology </p>
 </a>
</div>

<div className='link4'>
 <a href='https://eitex.bdu.edu.et/'>
      <img src='https://www.alluniversity.info/img/uni/0/logo-6286.png' alt='bdu logo'/> 
      <br/>
     <p> BDU EITEX Ethiopian Institute of Textile </p>
      </a>
      </div>
      </div>
 </div>
    </div>
  );
}

export default Home;
