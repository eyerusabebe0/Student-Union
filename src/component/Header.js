import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";

function Header() {
const [timeLeft, setTimeLeft] = useState('');
  const [targetTime] = useState(new Date(Date.now() + 24 * 60 * 60 * 1000)); 

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = targetTime - now;
      
      if (difference > 0) {
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / (1000 * 60)) % 60);
        const seconds = Math.floor((difference / 1000) % 60);
        
        setTimeLeft(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
      } else {
        setTimeLeft('00:00:00');
        clearInterval(timer);
      }
    };

    const timer = setInterval(calculateTimeLeft, 1000);
    calculateTimeLeft(); 

    return () => clearInterval(timer);
  }, [targetTime]);
  const navigate = useNavigate();

  const handleSelect = (e) => {
    const value = e.target.value;
    if (value) {
      navigate(value);  
    }
  };

  return (

    <div className='header'>
    <header>
      <div className='img'>

        <a href='/'> <img src='https://www.alluniversity.info/img/uni/0/logo-6286.png' alt='bdu logo'/></a>
      
      <h1>BDU Student Union Selection</h1>
</div>
      <nav>
        <Link to='/'>Home</Link>
      
        <select onChange={handleSelect}>
      <option value="">Candidate</option>
      <option value="/candidate1">Candidate1</option>
      <option value="/candidate2">Candidate2</option>
      <option value="/candidate3">Candidate3</option>
      <option value="/candidate4">Candidate4</option>
    </select>
          <Link to='/vote'>Vote</Link>
      </nav>
    </header>
 <h2 className='time' style={{color:'red',marginTop:'80px',textAlign:'right',position:'fixed',top:'0',right:'0',fontSize:'20px'}}>Time Remaining: {timeLeft}</h2>
    </div>
  );
}

export default Header;
