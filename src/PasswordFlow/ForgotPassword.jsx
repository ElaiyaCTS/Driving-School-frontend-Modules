import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { URL } from "../App";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!username) return setError("Username, Email, or Mobile is required.");

    try {
      await axios.post(`${URL}/api/user/forgot-password`, { username });
      setToast("OTP sent successfully!");
      setTimeout(() => setToast(""), 2000);

      // 👉 Move to OTP verification and pass username
      setTimeout(() => navigate("/verify-otp", { state: { username } }), 2000);

    //   navigate("/verify-otp", { state: { username } });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send OTP.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="w-full max-w-md p-6 bg-gray-100 rounded-md shadow-md">
        <h2 className="mb-4 text-xl font-bold text-center">Forgot Password</h2>

        <form onSubmit={handleForgotPassword}>
          <input
            type="text"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setError("");
            }}
            className="block w-full p-2 mb-2 border rounded-lg"
            placeholder="Username"
            // placeholder="Username / Email / Mobile"
          />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button
            type="submit"
            className="w-full py-2 mt-2 font-semibold text-white bg-blue-500 rounded-lg"
          >
            Send OTP
          </button>  
        </form>

        {toast && (
          <div className="fixed top-5 right-5 bg-blue-600 text-white px-4 py-2 rounded-md">
            <span className="mr-2  bg-white rounded-3xl ">✔</span> {toast}
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
