// import { useState } from "react";
// import axios from "axios";
// import { URL } from "../App";
// import { useNavigate } from "react-router-dom";


// // const ForgotPassword = ({ setIsForgotPassword }) => {
// const ForgotPassword = () => {
//     const navigate =   useNavigate();
//   const [mobileNumber, setMobileNumber] = useState("");
//   const [errors, setErrors] = useState({});
//     const [toastOpen, setToastOpen] = useState(false);  
//   const [successMessage, setSuccessMessage] = useState("");

//   const validateMobile = () => {
//     if (!mobileNumber) return "Mobile number is required.";
//     if (!/^\d{10}$/.test(mobileNumber))
//       return "Enter a valid 10-digit mobile number.";
//     return "";
//   };
  
//   const handleForgotPassword = async (event) => {
//     event.preventDefault();
  
//     // const mobileError = validateMobile();
//     // setErrors({ mobile: mobileError });
  
//     // if (mobileError) return;


//     try {
//       const response = await axios.post(`${URL}/api/user/forgot-password`, {
//         username:mobileNumber,
//       });  
  
//       if (response.data.success) {
//         setSuccessMessage("Password reset request sent to mobile number.");
//         setToastOpen(true);
//         setTimeout(() => {
//           setToastOpen(false);
//         }, 2000);
//       }
//    else {
//         setErrors({
//           mobile: response.data.message || "Failed to send reset request.",
//         });
//       }
//     } catch (error) {
//       console.error("Forgot Password API Error:", error);
  
//       setErrors({
//         mobile:
//           error.response?.data?.message ||
//           "Something went wrong. Please try again later.",
//       });
//     }
//   };
  
//   return (
//     <>
//     <div className="flex items-center justify-center min-h-screen bg-white ">
//       <div className="w-full max-w-md p-4 bg-gray-100 rounded-md shadow-md">
//         <h2 className="mb-4 text-xl font-bold text-center">Forgot Password?</h2>
//         <h6 className="mb-4 text-sm text-center">
//           Please enter the <span className="text-blue-600">Mobile Number</span>  (or) <span className="text-blue-600">Email</span> associated with your account, and
//           we&apos;ll send you an OTP to verify your identity.
//         </h6>

//         <form onSubmit={handleForgotPassword}>
//           <div className="relative mb-4">
//             <input
//               type="text"
//               value={mobileNumber}
//               onChange={(e) => setMobileNumber(e.target.value)}
//               className="block w-full p-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
//               placeholder="Mobile Number or Email"
//             />
//             {errors.mobile && (
//               <p className="text-sm text-red-500">{errors.mobile}</p>
//             )}
//           </div>


//           <button
//             type="submit"
//             className="w-full py-2 font-semibold text-white bg-blue-500 rounded-lg hover:bg-blue-600"
//           >
//             Submit
//           </button>

//           <div className="flex justify-center mt-4">
//             <button
//               type="button"
//               className="px-6 py-2 text-sm text-blue-500"
//               onClick={() => navigate(-1)}

//             >
//               Back to Login
//             </button>
//           </div>
//         </form>
        
//       {toastOpen && (
//         <div
//           id="toast-success"
//           className="fixed flex items-center justify-center w-full max-w-xs p-4 text-white bg-blue-700 rounded-md shadow-md top-5 right-5"
//           role="alert"
//         >
//           <div className="inline-flex items-center justify-center w-8 h-8 text-green-700 bg-white rounded-md shrink-0 dark:bg-green-800 dark:text-green-200">
//             <svg
//               className="w-5 h-5"
//               aria-hidden="true"
//               xmlns="http://www.w3.org/2000/svg"
//               fill="currentColor"
//               viewBox="0 0 20 20"
//             >
//               <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
//             </svg>
//             <span className="sr-only">Check icon</span>
//           </div>
//           <div className="text-sm font-normal ms-3">Password reset send !!!</div>
//         </div>
//       )}
//       </div>
//       </div>
//     </>
//   );
// };

// export default ForgotPassword;

import { useState } from "react";
import axios from "axios";
import { URL } from "../App";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const navigate = useNavigate();

  // Step management
  const [step, setStep] = useState(1);

  // Step 1: Forgot password
  const [username, setUsername] = useState("");
  const [errors, setErrors] = useState({});
  const [toastOpen, setToastOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  // Step 2: OTP verification
  const [otp, setOtp] = useState("");
  const [resetToken, setResetToken] = useState("");

  // Step 3: Change password
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // -------------------------
  // Step 1: Request OTP
  // -------------------------
  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!username) {
      setErrors({ username: "Username, Email, or Mobile is required." });
      return;
    }

    try {
      const response = await axios.post(`${URL}/api/user/forgot-password`, { username });
      setToastOpen(true);
      setSuccessMessage("OTP sent successfully to your registered email.");
      setTimeout(() => setToastOpen(false), 3000);
      setStep(2); // Move to OTP verification step
    } catch (error) {
      setErrors({
        username:
          error.response?.data?.message ||
          "Failed to send OTP. Please try again later.",
      });
    }
  };

  // -------------------------
  // Step 2: Verify OTP
  // -------------------------
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp) {
      setErrors({ otp: "OTP is required." });
      return;
    }

    try {
      const response = await axios.post(`${URL}/api/user/verify-otp`, { username, otp });
      setResetToken(response.data.resetToken);
      setToastOpen(true);
      setSuccessMessage("OTP verified successfully. You can now reset your password.");
      setTimeout(() => setToastOpen(false), 3000);
      setStep(3); // Move to change password step
    } catch (error) {
      setErrors({
        otp:
          error.response?.data?.message ||
          "Invalid OTP. Please try again.",
      });
    }
  };

  // -------------------------
  // Step 3: Change Password
  // -------------------------
  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!newPassword || !confirmPassword) {
      setErrors({ newPassword: "All password fields are required." });
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrors({ confirmPassword: "Passwords do not match." });
      return;
    }

    try {
      await axios.post(`${URL}/api/user/change-password`, { resetToken, newPassword });
      setToastOpen(true);
      setSuccessMessage("Password changed successfully!");
      setTimeout(() => setToastOpen(false), 3000);
      setTimeout(() => navigate("/"), 3000); // Redirect to login after a delay
    //   navigate("/");
    } catch (error) {
      setErrors({
        newPassword:
          error.response?.data?.message ||
          "Failed to reset password. Please try again.",
      });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="w-full max-w-md p-6 bg-gray-100 rounded-md shadow-md">
        <h2 className="mb-4 text-xl font-bold text-center">
          {step === 1
            ? "Forgot Password?"
            : step === 2
            ? "Verify OTP"
            : "Reset Password"}
        </h2>

        {step === 1 && (
          <form onSubmit={handleForgotPassword}>
            <div className="mb-4">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="block w-full p-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Username"
                // placeholder="Username / Email / Mobile"
              />
              {errors.username && <p className="text-sm text-red-500">{errors.username}</p>}
            </div>
            <button
              type="submit"
              className="w-full py-2 font-semibold text-white bg-blue-500 rounded-lg hover:bg-blue-600"
            >
              Send OTP
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleVerifyOtp}>
            <div className="mb-4">
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="block w-full p-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter OTP"
              />
              {errors.otp && <p className="text-sm text-red-500">{errors.otp}</p>}
            </div>
            <button
              type="submit"
              className="w-full py-2 font-semibold text-white bg-blue-500 rounded-lg hover:bg-blue-600"
            >
              Verify OTP
            </button>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={handleChangePassword}>
            <div className="mb-4">
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="block w-full p-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="New Password"
              />
              {errors.newPassword && <p className="text-sm text-red-500">{errors.newPassword}</p>}
            </div>
            <div className="mb-4">
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="block w-full p-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Confirm Password"
              />
              {errors.confirmPassword && (
                <p className="text-sm text-red-500">{errors.confirmPassword}</p>
              )}
            </div>
            <button
              type="submit"
              className="w-full py-2 font-semibold text-white bg-blue-500 rounded-lg hover:bg-blue-600"
            >
              Reset Password
            </button>
          </form>
        )}

        <div className="flex justify-center mt-4">
          <button
            type="button"
            className="px-6 py-2 text-sm text-blue-500"
            onClick={() => navigate(-1)}
          >
            Back to Login
          </button>
        </div>

        {toastOpen && (
          <div className="fixed flex items-center justify-center w-full max-w-xs p-4 text-white bg-blue-700 rounded-md shadow-md top-5 right-5">
            <div className="inline-flex items-center justify-center w-8 h-8 text-green-700 bg-white rounded-md">
              ✔
            </div>
            <div className="text-sm font-normal ms-3">{successMessage}</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;


