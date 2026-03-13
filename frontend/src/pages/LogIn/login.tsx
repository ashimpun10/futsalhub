import type { ReactElement } from "react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { axiosClient } from "../../lib/api";

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps): ReactElement {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [failed, setFailed] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await axiosClient.post("/login/", {
        username: formData.username,
        password: formData.password,
      });
      console.log(res.data);
      navigate("/");
      onLogin();
    } catch (error) {
      console.error("Login failed:", error);
      setFailed(true);
    }
  };
  return (
    <>
      <form
        className="max-w-md mx-auto mt-10 p-6 rounded-lg shadow-md bg-gray-400 text-center"
        onSubmit={handleLogin}
      >
        <input
          type="text"
          placeholder="Enter your username or email"
          className="w-full mb-4 p-2  bg-white rounded"
          name="username"
          onChange={(e) => {
            setFormData({ ...formData, username: e.target.value });
          }}
        />
        <input
          type="password"
          placeholder="Enter your password"
          className="w-full mb-4 p-2 bg-white rounded"
          name="password"
          onChange={(e) => {
            setFormData({ ...formData, password: e.target.value });
          }}
        />
        <input
          type="submit"
          value="Log In"
          className="w-1/2 bg-blue-500 text-white py-2 px-4 rounded cursor-pointer hover:bg-blue-600 transition duration-300 "
        />
        {failed && (
          <p className="text-red-500 mb-4 font-semibold text-lg">
            Invalid username or password. Please try again.
          </p>
        )}
      </form>
    </>
  );
}
