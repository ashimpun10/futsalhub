import type { ReactElement } from "react";
import {useState} from "react";
import axios from "axios";
export default function Login(): ReactElement {

  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const handleLogin = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
        const res=await axios.post("http://localhost:3000/login/",{
           username: formData.username,
           password: formData.password
        });
        console.log(res.data);
    }catch (error) {
        console.error("Login failed:", error);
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
          onChange={(e)=>{setFormData({...formData, username: e.target.value})}}
        />
        <input
          type="password"
          placeholder="Enter your password"
          className="w-full mb-4 p-2 bg-white rounded"
          name="password"
          onChange={(e)=>{setFormData({...formData, password: e.target.value})}}
        />
        <input
          type="submit"
          value="Log In"
          className="w-1/2 bg-blue-500 text-white py-2 px-4 rounded cursor-pointer hover:bg-blue-600 transition duration-300 "
        />
      </form>
    </>
  );
}
