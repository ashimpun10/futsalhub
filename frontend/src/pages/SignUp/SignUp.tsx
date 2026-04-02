import { useNavigate } from "react-router";
import { useState } from "react";
import type { ReactElement } from "react";
import axios from "axios";
import showPasswordIcon from "../../assets/images/icons/show.png";
import hidePasswordIcon from "../../assets/images/icons/hide.png";
import { axiosClient } from "../../lib/api";

export default function SignUp(): ReactElement {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    fullname: "",
  });
  const [isShowPassword, setShowPassword] = useState(false);
  const [suggestion, setSuggestion] = useState("");
  const [loading,setLoading]=useState(false)
  

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setLoading(true)
      const response = await axiosClient.post("/signup/", formData);
      console.log(response.data);
      setLoading(false)
      console.log("Username from response:", response.data.user.username);
      sessionStorage.setItem("username", response.data.user.username);
      sessionStorage.setItem("email",response.data.user.email)
      navigate("/verify-otp");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const suggestionName = error.response?.data.suggestion || "";
        setSuggestion(suggestionName);
        setLoading(false)
        setFormData((prev) => ({ ...prev, username: suggestionName }));
      } else {
        console.log("Unexpected error:", error);
      }
    }
  };


  return (
    <>
        {loading ? (
          <div className="max-w-md mx-auto mt-10 p-6 rounded-lg shadow-md bg-gray-400 text-center ">
            <p className="text-xl my-auto text-green-300 font-extrabold text-center">Your registration is being processed. Please wait</p>
            </div>
          ):
          (
            <form
          className="max-w-md mx-auto mt-10 p-6 rounded-lg shadow-md bg-gray-400 "
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            placeholder="Username"
            className="w-full mb-4 p-2  bg-white rounded"
            value={suggestion ? suggestion : formData.username}
            required
            onChange={(e) => {
              setFormData({ ...formData, username: e.target.value });
              setSuggestion("");
            }}
          />
          <input
            type="text"
            placeholder="Full Name"
            className="w-full mb-4 p-2  bg-white rounded"
            required
            onChange={(e) => {                setFormData({ ...formData, fullname: e.target.value });              setSuggestion("");
            }}
          />
          {suggestion && (
            <p className="text-red-500 mb-4 font-semibold text-lg">
              Username is already taken! Try {suggestion}
            </p>
          )}

          <input
            type="email"
            placeholder="Email"
            className="w-full mb-4 p-2 bg-white rounded"
            required
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
            }}
          />
          <div className="flex ">
            <input
              type={isShowPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full mb-4 p-2 bg-white rounded rounded-r-none"
              required
              onChange={(e) => {
                setFormData({ ...formData, password: e.target.value });
              }}
            />
            <button
              type="button"
              className="rounded rounded-l-none bg-gray-300 mb-4 py-2 px-4"
              onClick={() => {
                setShowPassword(!isShowPassword);
              }}
            >
              <img
                src={isShowPassword ? showPasswordIcon : hidePasswordIcon}
                alt="Show Password"
                className="w-4 h-4"
              />
            </button>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded active:scale-90"
          >
            Sign Up
          </button>
        </form>
          )}
        
    </>
  );
}
