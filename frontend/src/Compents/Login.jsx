import axios from 'axios'
import React, { useState } from 'react'
import {toast} from 'react-toastify'
function Login() {
    const [formData, setFormData] = useState({
        Name:"",
        Email:"",
        Password:"",
        Address:"",
        Course:""
    })
    
    const handleChange = (e)=>{
     setFormData({
        ...formData,[e.target.name]:e.target.value
     })
      
    }
    const handleSubmit = async(e)=>{
        e.preventDefault()
        console.log(formData);
        try {
            const response = await axios.post('http://localhost:4000/register', formData)
            console.log(response.data);
            
             toast.success('User Registered Successfully');
        } catch (error) {
            console.log(error);
            toast.error({error:'internal error'})
        }

     }
  return (
    <div className='flex items-center justify-center min-h-screen bg-gray-100'>
        <form onSubmit={handleSubmit} className='w-full mt-10 max-w-md bg-white p-5 space-y-5'>
            <div>
                <label htmlFor="">Name</label>
                <input type="text" name='Name' value={formData.Name} onChange={handleChange} className='w-full px-2 py-3 border rounded-lg'/>
            </div>
              <div>
                <label htmlFor="">Email</label>
                <input type="email" name='Email' value={formData.Email} onChange={handleChange} className='w-full px-2 py-3 border rounded-lg'/>
            </div>
            <div>
                <label htmlFor="">Password</label>
                <input type="password" name='Password' value={formData.Password} onChange={handleChange} className='w-full px-2 py-3 border rounded-lg'/>
            </div>
            <div>
                <label htmlFor="">Address</label>
                <input type="text" name='Address' value={formData.Address} onChange={handleChange} className='w-full px-2 py-3 border rounded-lg'/>
            </div>
            <div>
                <label htmlFor="">Course</label>
                <input type="text" name='Course' value={formData.Course} onChange={handleChange} className='w-full px-2 py-3 border rounded-lg'/>
            </div>
            <button type='submit' className='w-full bg-green-500 cursor-pointer rounded-lg p-3'>Login</button>
        </form>
    </div>
  )
}

export default Login