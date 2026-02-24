import { useNavigate } from "react-router";
import { useState, useEffect } from "react";
import type { ReactElement } from "react";
import axios from "axios";
import showPasswordIcon from "../../assets/images/icons/show.png";
import hidePasswordIcon from "../../assets/images/icons/hide.png";

export default function SignUp(): ReactElement {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [isShowPassword, setShowPassword] = useState(false);
  const [suggestion, setSuggestion] = useState("");

  // Update username field with suggestion when it changes
  useEffect(() => {
    if (suggestion) {
      setFormData({ ...formData, username: suggestion });
    }
  }, [suggestion]);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3000/signup/",
        formData,
      );
      navigate("/");
      console.log(response.data);
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setSuggestion(error.response?.data.suggestion || "");
      } else {
        console.log("Unexpected error:", error);
      }
    }
  };

  return (
    <>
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
    </>
  );
}
