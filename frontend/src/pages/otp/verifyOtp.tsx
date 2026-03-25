import { useState, type ReactElement } from "react";
import { axiosClient } from "../../lib/api";
import axios from "axios";

export default function VerifyOtp(): ReactElement {
    const [otp, setOtp] = useState("");
    const [otpError,setOtpError]=useState(false)
    const [errorMessage,setErrorMessage]=useState("")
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
               setOtpError(true)
              console.log(response.data);
            } catch (error: unknown) {
                
                if(axios.isAxiosError(error)){
                    setOtpError(true)
                    setErrorMessage(error.response?.data.message)
                     console.log("Error occured:", error.message);
                }else{
                    console.log("Unexpected error occured:",error)
                }
             
            }
          };

           const handleResendOtp = async () => {
    try {
      const response = await axiosClient.post("/resend-otp/");
      console.log(response.data);
      alert("OTP resent! Please check your email.");
    } catch (error: unknown) {
      console.log("Unexpected error:", error);
    }
  };
    return(
        <div className="max-w-md mx-auto mt-10 p-6 rounded-lg shadow-md bg-gray-400 text-center">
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
                    Error:   {errorMessage}
                </p>
            ) }
          </form>
          <h1 className="text-2xl font-bold my-4">OR!</h1>
          <p className="text-gray-700">
            Click below if you don't get your OTP within 5 minutes. We will resend the OTP to your email.
          </p>
          <button className="bg-blue-500 text-white py-2 mt-4 rounded active:scale-90 w-1/3 mx-auto" onClick={handleResendOtp}>
            Resend OTP
          </button>
        </div>
    )
}