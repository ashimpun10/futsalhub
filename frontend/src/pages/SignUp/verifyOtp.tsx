import { useState, type ReactElement } from "react";
import axios from "axios";
import { useNavigate } from "react-router";
import { axiosClient } from "../../lib/api";



export default function VerifyOtp(): ReactElement {
  const navigate=useNavigate()
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [resend, setResend] = useState(false);
  const handleOtp = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const username = sessionStorage.getItem("username");
    console.log("Username from sessionStorage:", username);
    console.log("OTP being sent:", otp);
    try {
      const response = await axiosClient.post("/signup/verify-otp/", {
        otp,
        username,
      });
      console.log(response.data);
      navigate("/signupDashboard")
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setOtpError(true);
        setErrorMessage(error.response?.data.message);
        console.log("Error occured:", error.message);
      } else {
        console.log("Unexpected error occured:", error);
      }
    }
  };

  const handleResendOtp = async () => {
    try {
      setResend(true);
      const username = sessionStorage.getItem("username");
      const email = sessionStorage.getItem("email");
      const response = await axiosClient.post("/signup/resend-otp/", {
        username,
        email,
      });
      console.log(response.data);
      setResend(false);
    } catch (error: unknown) {
      console.log("Unexpected error:", error);
      setResend(false);
    }
  };
  return (
    <div className="max-w-md mx-auto mt-10 p-6 rounded-lg shadow-md bg-gray-400 text-center">
      {resend ? (
        <>
          <p className="text-2xl text-green-400 font-extrabold text-center my-auto ">
            OTP is being resent please wait for some time
          </p>
        </>
      ) : (
        <>
          <h1 className="text-2xl font-bold mb-4">OTP Sent!</h1>
          <p className="text-gray-700">
            Please check your email for the OTP to complete your registration by
            entering OTP below.
          </p>
          <form className="flex flex-col mt-8" onSubmit={handleOtp}>
            <input
              type="text"
              name="otp"
              placeholder="Enter 6 digit OTP"
              maxLength={6}
              required
              onChange={(e) => {
                const value = e.target.value;
                setOtp(value);
              }}
              className="bg-white  p-1 rounded text-center w-2/3 mx-auto text-2xl font-semibold"
            />
            <input
              type="submit"
              value="Verify OTP"
              className=" bg-blue-500 text-white py-2 mt-4 rounded active:scale-90 w-1/3 mx-auto"
            />
            {otpError && (
              <p className="text-2xl mt-5 text-red-600">
                Error: {errorMessage}
              </p>
            )}
          </form>
          <h1 className="text-2xl font-bold my-4">OR!</h1>
          <p className="text-gray-700">
            Click below if you don't get your OTP within 5 minutes. We will
            resend the OTP to your email.
          </p>
          <button
            className="bg-blue-500 text-white py-2 mt-4 rounded active:scale-90 w-1/3 mx-auto"
            onClick={handleResendOtp}
          >
            Resend OTP
          </button>
        </>
      )}
    </div>
  );
}
