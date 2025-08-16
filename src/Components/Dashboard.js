import React from 'react';
import { Link } from 'react-router-dom';


export default function Dashboard() {
  return (
    <>
      <img src='lib.png' style={{ float:'right', padding:'80px 10px 150px 10px', height:'700px', width:'700px'}}></img>
      <div className="container-fluid" style={{ height: '900px', backgroundColor: 'beige', padding: '200px 10px 10px 200px' }}>
        <h1> DIGITAL LIBRARY </h1>
        <h3>Come Join Us!</h3>
        <p> We are so excited to have you here. If you haven't already, create an account to get access to read E-Books.</p>

        <div className="row">
          <div className="col-md-6" style={{ backgroundColor: 'gold', float: 'center', width: '250px' }}>
            <button style={buttonStyle}><Link to='signup' style={linkStyle}>Sign Up</Link></button>
          </div>
        
          <div className="col-md-6" style={{ backgroundColor: 'gold', float: 'center', width: '250px', marginTop: '20px' }}>
            <button style={buttonStyle}><Link to='signin' style={linkStyle}>Sign In</Link></button>
          </div>
        </div>
      </div>
    </>
  )
}


const buttonStyle = {
  backgroundColor: '#04AA6D', // Change button color
  color: 'white', // Change text color
  padding: '16px 20px', // Increase padding
  border: 'none', // Remove border
  borderRadius: '10px', // Add border radius for rounded corners
  cursor: 'pointer', // Change cursor on hover
  width: '100%', // Set width to 100%
  fontSize: '25px', // Increase font size
}

// Custom styles for the link
const linkStyle = {
  textDecoration: 'none', // Remove underline
  color: 'white', // Change text color
}
