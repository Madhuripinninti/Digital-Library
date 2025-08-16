import React from 'react'
import NavBar from './NavBar'

export default function Home() {
  return (
  
    <>
      <NavBar></NavBar>
     <div className="home">
     <div className="bg-img" style={{
  position: 'relative',
  width: '1200px',
  height: '500px',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  padding: '200px 400px',
  opacity: '0.5'
}}>

  <img src="home bg.png"/>
  
      
    </div>
    <div className="content">
      <center>
      <h2>Welcome to the Library!</h2>
      <p>Explore our collection of books and information.</p> </center>
    </div>
  </div>
    </>
  )
}
