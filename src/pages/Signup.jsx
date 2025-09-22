import { Link } from "react-router-dom";

function Signup() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-10">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h1 className="text-4xl font-bold text-center text-gray-800">Sign Up</h1>
        <p className="text-center text-gray-500 mt-2">Create an account to start investing in chit funds.</p>

        <div className="mt-6">
          <input 
            type="text" 
            placeholder="Full Name" 
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" 
          />
          <input 
            type="email" 
            placeholder="Email" 
            className="w-full mt-4 p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" 
          />
          <input 
            type="password" 
            placeholder="Password" 
            className="w-full mt-4 p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" 
          />
          <button className="w-full mt-6 bg-red-600 text-white font-bold py-3 rounded-lg hover:bg-red-700 transition duration-300">
            Sign Up
          </button>
        </div>

        <p className="text-center text-gray-500 mt-4">
          Already have an account? <Link to="/login" className="text-red-600 font-semibold hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;