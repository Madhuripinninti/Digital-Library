import React, { useState } from 'react';
import { Link } from 'react-router-dom';


export default function NavBar() {
 
  
  

  return (
    <nav>
      <div className="container-fluid" style={{ background: 'lavender', height: '180px' }}>
        <img src='bg-img.png' style={{ height:'180px', width:'1500px'}}/>
        </div>
        
        <div className="container-fluid" style={{ background: 'palegreen', height:'40px' }}>
          <ul>
            <li><i className="fa fa-home" aria-hidden="true"></i> <Link to="home"> Home</Link></li>
            
            <div className="dropdown">
              <button className="dropbtn" ><i class="fa fa-book" aria-hidden="true"></i> E-Books <i className="fa fa-caret-down"></i></button>
              
                <div className="dropdown-content" id="myDropdown">
                  <Link to="/os">OS</Link>
                  <Link to="/c">C</Link>
                  <Link to="/java">Java</Link>
                  <Link to="/magaz">Magazine</Link>
                  <Link to="/news">News paper</Link>
                </div>
              
            </div>
            
            <li><i className="fa fa-user-o" aria-hidden="true"></i> <Link to="/info"> Info</Link></li>
            <li><i className="fa fa-envelope-open-o" aria-hidden="true"></i> <Link to="/contact"> Contact</Link></li>
            <li><i className="fa fa-user-secret" aria-hidden="true"></i> <Link to="/privacy"> Privacy Policy</Link></li>
            <li><i className="fa fa-sign-out" aria-hidden="true"></i> <Link to="/dashboard"> Logout</Link></li>
          </ul>
        </div>
     
    </nav>
  );
}
