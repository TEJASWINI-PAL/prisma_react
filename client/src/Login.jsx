import React, { useState } from 'react'

const Login = () => {
     const createUserApi = "http://localhost:4000/api/user/createUser"
    const [user, setUser] = useState({
        name: "",
        email: "",
        name: ""
    })
   
const handleChange=(event)=>{
    event.preventDefault();
    const { name, value } = event.target;
    console.log(name, value)
    setUser({ ...user, [name]: value })
}

const handleSubmit=async(e)=>{
    e.preventDefault();
    console.log("value",user)
        const response = await fetch(createUserApi, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(user),
        });

        if (response.ok) {
            console.log('Form submitted successfully!');
            setUser({name: "",email: "",password: ""})
        } else {
            console.error('Form submission failed!');
        }
}
  return (
    <>
        <form onSubmit={handleSubmit} >
  <div class="form-group">
    <label for="exampleInputEmail1">Name</label>
    <input type="text" name='name' value={user.name}  class="form-control" onChange={handleChange} id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="Enter email"></input>
    
  </div>
  <div class="form-group">
    <label for="exampleInputPassword1">Email</label>
    <input type="email" name='email' value={user.email} class="form-control" onChange={handleChange} id="exampleInputPassword1" placeholder="Email"></input>
  </div>
  <div class="form-group">
    <label for="exampleInputPassword1">Password</label>
    <input type="password" name='password' value={user.password} class="form-control"  onChange={handleChange} id="exampleInputPassword1" placeholder="Password"></input>
  </div>
  
  <button type="submit" class="btn btn-primary" >Submit</button>
</form>
        
</>
  )
}

export default Login