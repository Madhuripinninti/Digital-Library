import React from 'react';
import './Signin.css'; 
import axios from 'axios';
import { useState } from 'react';

function Signin() {
  const [data, setUsers] = useState({
    email: "",
    name: ""
  });

  

  const handleSubmit = (event) => {
    event.preventDefault();
    const api = 'http://localhost:5000/api/login-user'
        axios.post(api,data).then((response) => {
            console.log(response.data)
            // alert(response.status)
            alert(response.data.message)
            if(response.status===200){
              window.location.href='/home';
            }            
        })

        .catch(error => {
          console.log(error.response)

          if(error.response.status===401)
          {
            alert(error.response.data.message)
          }
          else{
            alert(error)
          }
        });
  };

  return (
    <>
      <center><h2>Sign In</h2></center>
      <form action="/Home" onSubmit={handleSubmit}>
        <div className="imgcontainer">
          <img src="img_avatar2.png" alt="Avatar" className="avatar" />
        </div>

        <div className="container">
          <label htmlFor="uname"><b>Username</b></label>
          <input type="text" placeholder="Enter Username" name="email" required  value={data.email}
            onChange={(e) =>
                setUsers({...data, email: e.target.value })
            } />

          <label ><b>Password</b></label>
          <input type="password" placeholder="Enter Password" name="psww" required  value={data.psww}
            onChange={(e) =>
                setUsers({...data, psww: e.target.value })
            }/>
                
          <button type="submit" style={{ height:'50px', width:'90px', background:'green'}}>Login</button>
          <label>
            <input type="checkbox" defaultChecked name="remember" /> Remember me
          </label>
        </div>

        <div className="container" style={{ backgroundColor: '#f1f1f1' }}>
          <button type="button" className="cancelbtn">Cancel</button>
          <span className="psw">Forgot <a href="#">password?</a></span>
        </div>
      </form>
    </>
  );
}

export default Signin;