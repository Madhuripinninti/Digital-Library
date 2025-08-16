import React from 'react'
import NavBar from './NavBar'

export default function Contact() {
  return (
    <> 
    <NavBar></NavBar>
  <div>
  <div className="bg-img">
  <img src="home bg.png"/>
  
    <div className="content">
    <h1>Library Information</h1>

    <h2>Contact Us</h2>
   <p> <i class="fa fa-phone-square" aria-hidden="true"></i> Phone: +91 98765 43210 </p> 
   <p> <i class="fa fa-envelope" aria-hidden="true"></i> Email: digitallibrary@gmail.com </p>

    <h2> Connect With Us </h2>
    <p> <i class="fa fa-facebook-square" aria-hidden="true"></i> Facebook: https://www.facebook.com/DigitalLibrary </p>
    <p> <i class="fa fa-twitter-square" aria-hidden="true"></i> Twitter: twitter.com/DigitalLibrary </p>
    <p> <i class="fa fa-instagram" aria-hidden="true"></i> Instagram: instagram.com/DigitalLibrary </p>
    <p>Get detailed information about our library services and policies.</p>
  </div>
</div>
</div>
  </>
  )
}
