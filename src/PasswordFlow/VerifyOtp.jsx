import { useState, useEffect } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { URL } from "../App";

const VerifyOtp = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  // 🔒 Redirect if username is missing (page refreshed directly)
  useEffect(() => {
    if (!state?.username) navigate("/forgot-password");
  }, [state, navigate]);

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp) return setError("OTP is required.");

    try {
      const res = await axios.post(`${URL}/api/user/verify-otp`, {
        username: state.username,
        otp,
      });
      const resetToken = res.data.resetToken;

      setToast("OTP verified successfully!");
      setTimeout(() => setToast(""), 2000);

      // 👉 Move to change password and pass resetToken
      setTimeout(() => navigate("/change-password", { state: { resetToken } }), 2000);
    //   navigate("/change-password", {
    //     state: { resetToken },
    //   });
    } catch (err) {
      setError(err.response?.data?.message || "Invalid OTP.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="w-full max-w-md p-6 bg-gray-100 rounded-md shadow-md">
        <h2 className="mb-4 text-xl font-bold text-center">Verify OTP</h2>

        <form onSubmit={handleVerifyOtp}>
          <input
            type="text"
            value={otp}
            onChange={(e) => {
              setOtp(e.target.value);
              setError("");
            }}
            className="block w-full p-2 mb-2 border rounded-lg"
            placeholder="Enter OTP"
          />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button
            type="submit"
            className="w-full py-2 mt-2 font-semibold text-white bg-blue-500 rounded-lg"
          >
            Verify OTP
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

export default VerifyOtp;
