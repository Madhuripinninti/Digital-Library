import './App.css';
import Dashboard from './Components/Dashboard';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Components/Home';
import Ebooks from './Components/Ebooks';
import Info from './Components/Info';
import Privacy from './Components/Privacy';
import Contact from './Components/Contact';

import Signup from './Components/Signup';
import NavBar from './Components/NavBar';
import Os from './Components/Os';
import C from './Components/C';
import Java from './Components/Java';
import Magazine from './Components/Magazine';
import News from './Components/News';
import Signin from './Components/Signin';


function App() {
  return (
    <>
   
      <BrowserRouter>
      

      
            <Routes>
              <Route path="/" element={<Dashboard/>}/>
              <Route path="/dashboard" element={<Dashboard/>}/>
              <Route path="/home" element={<Home/>}/>
              <Route path="/ebooks" element={<Ebooks/>}/>
              <Route path="/os" element={<Os/>}/>
              <Route path="/c" element={<C/>}/>
              <Route path="/java" element={<Java/>}/>
              <Route path="/magaz" element={<Magazine/>}/>
              <Route path="/news" element={<News/>}/>
              <Route path="/info" element={<Info/>}/>
              <Route path="/contact" element={<Contact/>}/>
              <Route path="/privacy" element={<Privacy/>}/>
              {/* <Route path="/" element={<Logout/>}/> */}
              <Route path="/signin" element={<Signin/>}/>
              <Route path="/signup" element={<Signup/>}/>
              
            </Routes>
          
       
      </BrowserRouter>
    </>
  );
}

export default App;
