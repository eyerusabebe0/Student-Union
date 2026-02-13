import React, { useState ,useEffect} from 'react';
import { Link, useNavigate } from "react-router-dom";
function Vote() {
  const[shownMain,setMainShown]=useState(false);
 const [count1, setCount1] = useState(() => {
    const saved = localStorage.getItem('voteCount1');
    return saved ? parseInt(saved, 10) : 0;
  });
  
  const [count2, setCount2] = useState(() => {
    const saved = localStorage.getItem('voteCount2');
    return saved ? parseInt(saved, 10) : 0;
  });
  
  const [count3, setCount3] = useState(() => {
    const saved = localStorage.getItem('voteCount3');
    return saved ? parseInt(saved, 10) : 0;
  });
  
  const [count4, setCount4] = useState(() => {
    const saved = localStorage.getItem('voteCount4');
    return saved ? parseInt(saved, 10) : 0;
  });

 
  useEffect(() => {
    localStorage.setItem('voteCount1', count1.toString());
  }, [count1]);

  useEffect(() => {
    localStorage.setItem('voteCount2', count2.toString());
  }, [count2]);

  useEffect(() => {
    localStorage.setItem('voteCount3', count3.toString());
  }, [count3]);

  useEffect(() => {
    localStorage.setItem('voteCount4', count4.toString());
  }, [count4]);


  const clearAllVotes = () => {
    setCount1(0);
    setCount2(0);
    setCount3(0);
    setCount4(0);
    localStorage.removeItem('voteCount1');
    localStorage.removeItem('voteCount2');
    localStorage.removeItem('voteCount3');
    localStorage.removeItem('voteCount4');
  };
  return (
    <div className='vote'>
<h1>Welcome To Voting Page</h1>
{!shownMain && (

<form onSubmit={(e) => {
  e.preventDefault();
  setMainShown(true);
}}>
  <label>
    Full Name</label>
  <input type='text' name='fullname' placeholder='fullname' required/>
  <label>
    ID No.</label>
  <input  name='id' placeholder='BDU....' required/>
  <label>
    Department</label>
  <input type='text' name='department' placeholder='department' required/>

  <input type='submit' value='Go to vote page' />
</form>
)}

{shownMain &&(
      <main>
      

<div className='s1'>
  <Link to='/candidate1' className='cd-link'>
    <img src='https://i.pinimg.com/originals/99/8f/41/998f41fc4c63e69c06b99a6e03629815.jpg' alt='saron pic'/>
    <p>
    <b>Saron Abebe</b><br/>
    4<sup>th</sup> year SE Student
    </p>
  </Link>
  <button onClick={()=>setCount1(count1+1)}>Vote:</button><span>{count1}</span>

         
</div>

<div className='s2'>
  <Link to='/candidate2' className='cd-link'>
      <img src='https://i.pinimg.com/originals/b4/cb/d6/b4cbd639a71db86edfdfbbc57a85961a.jpg' alt='yonas pic'/>
      <p>
              <b>Yonas Teka</b>
            <br/>
            5<sup>th</sup> year Electrical Engineering Student
            <br/>
            </p>
    </Link>  
    <button onClick={()=>setCount2(count2+1)}>Vote</button>   <span>{count2}</span>   
  </div>   

 <div className='s3'>
  <Link to='/candidate3' className='cd-link'>
      <img src='https://www.chiwinmould.com/static/upload/image/20210716/1626407017762725.jpg' alt='selam pic'/>
      <p>
                <b>Selam Kassahun</b>
            <br/>
            4<sup>th</sup> year Computer Science Student
            <br/>
          </p>  
    </Link> 
    <button onClick={()=>setCount3(count3+1)}>Vote</button>   <span>{count3}</span>       
  </div>

<div className='s4'>
  <Link to='/candidate4' className='cd-link'>
      <img src='https://research.surgery.cuhk.edu.hk/lizhengrobotics/wp-content/uploads/2024/09/RAY-LAU-scaled.jpg' alt='alemu pic'/>

              <p>  <b>Alemu Taye</b>
            <br/>
            4<sup>th</sup> year Mechanical Engineering Student
            <br/>
            </p>
     </Link> 
    <button onClick={()=>setCount4(count4+1)}>Vote</button>   <span>{count4}</span>      
  </div>
</main>
)}
    </div>
    
  );
}

export default Vote;
