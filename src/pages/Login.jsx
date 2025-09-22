import axios from "axios";
import { useEffect } from "react";
import { TEST } from "../axios/api";
import { useNavigate } from "react-router-dom";

function Login() {

  // const api = "http://localhost:4000/api/test"
  const checkApi = async () => {
    const response = await axios.get(TEST);
    console.log(response.data);
  }

  const navigate = useNavigate();

  useEffect(() => {
    checkApi();
    navigate("/dashboard")
  } ,[])

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h1 className="text-4xl font-bold text-center text-gray-800">Welcome Back</h1>
        <p className="text-center text-gray-500 mt-2">Login to continue</p>
        
        <div className="mt-6">
          <input 
            type="text" 
            placeholder="Username or Email" 
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
          />
          <input 
            type="password" 
            placeholder="Password" 
            className="w-full p-3 border border-gray-300 rounded-lg mt-4 focus:outline-none focus:ring-2 focus:ring-red-500"
          />
          
          <button 
            className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition duration-300"
          >
            Log in
          </button>
          
          <div className="flex justify-between mt-4 text-sm text-gray-500">
            <a href="#" className="hover:underline">Forgot password?</a>
            <a href="#" className="hover:underline">Sign up</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;