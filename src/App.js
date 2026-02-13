import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import './App.css';
import Home from './page/Home';
import Vote from './page/Vote';

import Header from './component/Header';
import Candidate1 from './page/Candidate1';
import Candidate2 from './page/Candidate2';
import Candidate3 from './page/Candidate3';
import Candidate4 from './page/Candidate4';
import Footer from './component/Footer';

function App() {
  return (
    <div >
 
  <Router>
     <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
       <Route path='/candidate1' element={<Candidate1/>}/>
      <Route path='/candidate2' element={<Candidate2/>}/>
      <Route path='/candidate3' element={<Candidate3/>}/>
      <Route path='/candidate4' element={<Candidate4/>}/>
      <Route path='/vote' element={<Vote/>}/>
   
     
    </Routes>
  </Router>
  <Footer/>
    </div>
  );
}

export default App;
