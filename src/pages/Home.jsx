import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const messages = [
  "Welcome to Chit Funds - Secure Your Future Today!",
  "स्वागत है - एक सुरक्षित निवेश विकल्प",
];

function Home() {
  const [currentMessage, setCurrentMessage] = useState(0);

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % messages.length);
    }, 3000);

    return () => clearInterval(messageInterval);
  }, []);

  return (
    <div className="min-h-screen bg-green-100 text-[#0B3D91] flex flex-col items-center px-4 py-6 font-sans">
      {/* Animated Welcome Message */}
      <motion.div
        key={currentMessage}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center text-3xl md:text-5xl font-bold p-4 text-green-600 drop-shadow-lg"
      >
        <p>{messages[currentMessage]}</p>
      </motion.div>

      {/* Hero Section */}
      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between px-6 md:px-12 py-10">
        <div className="lg:w-1/2 text-center lg:text-left">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight text-green-700">
            Secure Your Future with Chit Funds
          </h1>
          <p className="text-lg md:text-xl mt-4 text-blue-700">
            A trusted and efficient way to save, invest, and grow your money.
          </p>
          <div className="mt-6 space-y-4 md:space-y-0 md:space-x-4 flex flex-col md:flex-row items-center justify-center lg:justify-start">
            <Link
              to="/plans"
              className="bg-green-600 hover:bg-green-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold text-lg shadow-md transition-transform transform hover:scale-105"
            >
              Explore Plans
            </Link>
            <Link
              to="/signup"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold text-lg shadow-md transition-transform transform hover:scale-105"
            >
              Sign Up
            </Link>
          </div>
        </div>
        <motion.div
          className="lg:w-1/2 mt-10 lg:mt-0 flex items-center justify-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="w-48 h-48 md:w-64 md:h-64 bg-blue-200 rounded-xl flex items-center justify-center shadow-lg border border-gray-300">
            <img
              className="w-40 h-40 md:w-60 md:h-60 object-cover rounded-lg shadow-lg"
              src="https://cdn.pixabay.com/photo/2024/02/20/15/38/ai-generated-8585737_1280.jpg"
              alt="AI Generated Image"
            />
          </div>
        </motion.div>
      </div>

      {/* Loans & Benefits Section */}
      <div className="container mx-auto text-center px-6 md:px-12 py-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-green-700 drop-shadow-lg">
          Loans & Benefits of Chit Funds
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Low Interest Loans",
              desc: "Access to quick loans at competitive rates.",
            },
            {
              title: "Guaranteed Returns",
              desc: "Your savings grow securely over time.",
            },
            {
              title: "Flexible Tenure",
              desc: "Choose a tenure that best fits your needs.",
            },
            {
              title: "Trusted by Millions",
              desc: "Proven financial tool used for generations.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white border border-blue-300 p-6 md:p-8 rounded-xl shadow-md hover:shadow-lg transition-transform transform hover:-translate-y-1"
            >
              <h3 className="text-xl md:text-2xl font-bold text-green-700">
                {item.title}
              </h3>
              <p className="mt-2 md:mt-4 text-lg text-blue-700">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
