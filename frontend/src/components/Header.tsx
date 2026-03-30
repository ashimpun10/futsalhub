import { NavLink, useNavigate } from "react-router";
import { axiosClient } from "../lib/api";
import "./Header.css";
import { useEffect } from "react";

interface HeaderProps {
  LoggedIn: boolean;
  onLogin: () => void;
  onLogout: () => void;
}

export default function Header({ LoggedIn, onLogin, onLogout }: HeaderProps) {
  const navigate = useNavigate();
   
  

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const res = await axiosClient.get("/logincheck/");
        onLogin();
        console.log("Login status:", res.data);
      } catch (error) {
        if (error instanceof Error) {
          console.error("Error checking login status:", error.message);
        } else {
          console.error("Error checking login status:", error);
        }
      }
    };

    checkLoginStatus();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[] );


  const handleLogOut = async () => {
    try{
    const res = await axiosClient.post("/logout/");
    console.log(res.data);
    navigate("/");
    onLogout();
    }catch(error){    
      if (error instanceof Error) {
        console.error("Logout failed:", error.message);
      }else {
      console.error("Logout failed:", error);
      }
    }
  };

  return (
    <>
      <div className="bg-gray-800 text-white p-4 flex flex-row justify-start gap-10 headerr">
        <NavLink to="/" className="flex items-center">
          <img
            src="/futsallogo.webp"
            alt="Futsal Hub Logo"
            className="h-8 inline-block mr-2 "
          />
          <h1 className="text-2xl font-bold name">Futsal Hub</h1>
        </NavLink>
        <div className="grow flex">
          <input
            name="search"
            type="search"
            placeholder="Search..."
            className="bg-gray-300 text-black p-2 rounded-l-md grow"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white p-2 rounded-r-md "
            onClick={() => navigate("/")}
          >
            Search
          </button>
        </div>
        <NavLink to="/booking" className="hover:underline p-2">
          My Booking
        </NavLink>
        {LoggedIn ? (
          <>
            <NavLink
              to="/profile"
              className="hover:scale-110 p-2 bg-gray-700 rounded-md w-20 text-center"
            >
              Profile
            </NavLink>
            <button
              className="hover:scale-110 p-2 bg-gray-700 rounded-md w-20 text-center"
              onClick={handleLogOut}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink
              to="/login"
              className="hover:scale-110 p-2 bg-gray-700 rounded-md w-20 text-center"
            >
              Login
            </NavLink>
            <NavLink
              to="/signup"
              className="hover:scale-110 p-2  bg-gray-700 rounded-md w-20 text-center"
            >
              Register
            </NavLink>
          </>
        )}
      </div>
    </>
  );
}
