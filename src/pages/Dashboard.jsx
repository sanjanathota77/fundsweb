import axios from "axios";
import Login from "./Login";
import { USER_LOGIN } from "../axios/api";

function Dashboard() {

  const getUserInfo = async () => {
    axios.get(USER_LOGIN , {

    })
  }

  

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-10">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-4xl">
        <h1 className="text-4xl font-bold text-center text-gray-800">User Dashboard</h1>
        <p className="text-center text-gray-500 mt-2">Track your chit fund contributions and withdrawals.</p>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-red-600 text-white p-6 rounded-lg text-center shadow-md">
            <h2 className="text-2xl font-bold">Total Contributions</h2>
            <p className="text-lg mt-2">₹50,000</p>
          </div>
          <div className="bg-gray-800 text-white p-6 rounded-lg text-center shadow-md">
            <h2 className="text-2xl font-bold">Withdrawals</h2>
            <p className="text-lg mt-2">₹20,000</p>
          </div>
          <div className="bg-red-500 text-white p-6 rounded-lg text-center shadow-md">
            <h2 className="text-2xl font-bold">Pending Amount</h2>
            <p className="text-lg mt-2">₹30,000</p>
          </div>
        </div>

        {/* Transactions Section */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold text-gray-800">Recent Transactions</h2>
          <div className="bg-gray-50 p-4 rounded-lg shadow-md mt-4">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  <th className="p-2">Date</th>
                  <th className="p-2">Type</th>
                  <th className="p-2">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-2">March 5, 2025</td>
                  <td className="p-2 text-green-600">Deposit</td>
                  <td className="p-2">₹10,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-2">March 2, 2025</td>
                  <td className="p-2 text-red-600">Withdrawal</td>
                  <td className="p-2">₹5,000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;