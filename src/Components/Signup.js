import React from 'react';
import axios from 'axios';
import { useState } from 'react';

export default function Signup() {
  
    const [data,setUsers]=useState({email:"",psw:"",psww:""});
      
      //INPUT CHANGE
      const handleInputChange=(event)=>{
          const{name,value}=event.target;
          setUsers((prevProps)=>({
            ...prevProps,[name]:value
          }));
          console.log(data)
      }
  
        // HANDLESUBMIT 
        const handleSubmit=(event)=>
        {
          event.preventDefault();
          console.log(data)
          axios.post('http://localhost:5000/api/add_user',data)
          .then((response)=>{
            console.log(response.data)
            if(response.status===200)
            {
              alert('Registered Successfully!');
              window.location.href="/signin"
              setUsers({
            
                email:"",
                psw:"",
                psww:""
              })
            }
            else{
              alert('Failed to egister')
            }
          });
  
        }
  return (
    <>
      <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc' }}>
        <div className="container">
          <h1>Sign Up</h1>
          <p>Please fill in this form to create an account.</p>
          <hr />

          <label htmlFor="email"><b>Email</b></label>
          <input type="text" placeholder="Enter Email" name="email" required  onChange={handleInputChange}/>

          <label htmlFor="psw"><b>Password</b></label>
          <input type="password" placeholder="Enter Password" name="psw" required onChange={handleInputChange}/>

          <label htmlFor="psw-repeat"><b>Repeat Password</b></label>
          <input type="password" placeholder="Repeat Password" name="psww" required onChange={handleInputChange} />

          <label>
            <input type="checkbox" defaultChecked name="remember" style={{ marginBottom: '15px' }} /> Remember me
          </label>

          <p>By creating an account you agree to our <a href="Privacy" style={{ color: 'dodgerblue' }}>Terms & Privacy</a>.</p>

          <div className="clearfix">
            <button type="button" className="cancelbtn">Cancel</button>
            <button type="submit" className="signupbtn" style={{height:'40px', width:'90px',background:'green'}}>Sign Up</button>
          </div>
        </div>
      </form>
    </>
  );
}