import type { ReactElement } from "react";
import { useState } from "react";
import axios from "axios";

export default function SignUp(): ReactElement {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3000/signup/",
        formData,
      );
      console.log(response.data);
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        alert( error.response?.data.message);
      } else {
        console.log("Unexpected error:", error);
      }
    }
  };

  return (
    <div>
      <form
        className="max-w-md mx-auto mt-10 p-6 rounded-lg shadow-md bg-gray-400 "
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          placeholder="Username"
          className="w-full mb-4 p-2  bg-white rounded"
          required
          onChange={(e) => {
            setFormData({ ...formData, username: e.target.value });
          }}
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 p-2 bg-white rounded"
          required
          onChange={(e) => {
            setFormData({ ...formData, email: e.target.value });
          }}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 p-2 bg-white rounded"
          required
          onChange={(e) => {
            setFormData({ ...formData, password: e.target.value });
          }}
        />
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded active:scale-90"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}
