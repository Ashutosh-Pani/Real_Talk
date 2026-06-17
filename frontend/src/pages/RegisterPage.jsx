import React, { useState } from 'react'
import { registerUser } from '../api/auth.api'
import useAuthStore from '../store/authStore'


const RegisterPage = () => {

    const { setAuth } = useAuthStore();

    const [formData, setFormData ] = useState({
        username: "",
        email: "",
        password: ""
    })
    const [loading, setLoading] = useState(false)

    const handleChange = (e) =>{
        setFormData((prev)=>({...prev,[e.target.name] : e.target.value}))
    }


    const handleSubmit = async(e) =>{
        e.preventDefault()

       try{ 
        setLoading(true)
        const data = await registerUser(formData);

        setAuth({
            user:data.user,
            token:data.token
        })
        console.log("User Register",data)
    }catch(error){
        console.error(error?.response?.data || error.message)
    }finally{
        setLoading(false)
    }
    }


    return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-4 border p-6 rounded"
      >
        <h1 className="text-2xl font-bold">
          Register
        </h1>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full border p-2 rounded"
        >
          {loading
            ? "Creating Account..."
            : "Register"}
        </button>
      </form>
    </div>
  );
}

export default RegisterPage
