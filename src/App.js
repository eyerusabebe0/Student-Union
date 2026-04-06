import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import './App.css';
import Home from './page/Home';
import Vote from './page/Vote';

import Header from './component/Header';
import Candidate1 from './page/Candidate1';
import Candidate2 from './page/Candidate2';
import Candidate3 from './page/Candidate3';
import Candidate4 from './page/Candidate4';
import Candidates from './page/Candidates';

import CandidateDetail from './page/CandidateDetail';
import Footer from './component/Footer';
import President from './page/President';
import VicePresident from './page/Vice-president';

function App() {
  return (
    <div >
 
  <Router>
     <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
       <Route path='/candidates' element={<Candidates/>}/>
      <Route path='/candidate2' element={<Candidate2/>}/>
      <Route path='/candidate3' element={<Candidate3/>}/>
      <Route path='/candidate4' element={<Candidate4/>}/>
       <Route path='/candidates' element={<Candidates/>}/>
       <Route path="/candidate/:id" element={<CandidateDetail />} />
      <Route path='/vote' element={<Vote/>}/>
       <Route path='/president' element={<President/>}/>
   <Route path='/vice-president' element={<VicePresident/>}/>
     
    </Routes>
  </Router>
  <Footer/>
    </div>
  );
}

export default App;
