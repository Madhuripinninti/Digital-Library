import React from 'react'
import NavBar from './NavBar'


export default function News() {
  return (
    <>
    <NavBar></NavBar>
    <div>
      <center><h1>News Papers</h1></center>
      <iframe
        src="n1.pdf"
        title="PDF Viewer"
        width="100%"
        height="500"
        frameBorder="0"
      ></iframe>

      <iframe
        src="n2.pdf"
        title="PDF Viewer"
        width="100%"
        height="500"
        frameBorder="0"
      ></iframe>
      <iframe
        src="n3.pdf"
        title="PDF Viewer"
        width="100%"
        height="500"
        frameBorder="0"
      ></iframe>
    </div>
    </>
  )
}
