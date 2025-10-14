import { useState, useEffect } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { URL } from "../App";

const ChangePassword = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!state?.resetToken) navigate("/forgot-password");
  }, [state, navigate]);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!newPassword || !confirmPassword)
      return setError("All fields are required.");
    if (newPassword !== confirmPassword)
      return setError("Passwords do not match.");

    try {
      await axios.post(`${URL}/api/user/change-password`, {
        resetToken: state.resetToken,
        newPassword,
      });
      setToast("Password changed successfully!");
      setTimeout(() => navigate("/"), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reset password.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="w-full max-w-md p-6 bg-gray-100 rounded-md shadow-md">
        <h2 className="mb-4 text-xl font-bold text-center">Reset Password</h2>

        <form onSubmit={handleChangePassword}>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="block w-full p-2 mb-2 border rounded-lg"
            placeholder="New Password"
          />
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="block w-full p-2 mb-2 border rounded-lg"
            placeholder="Confirm Password"
          />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button
            type="submit"
            className="w-full py-2 mt-2 font-semibold text-white bg-blue-500 rounded-lg"
          >
            Change Password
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

export default ChangePassword;
