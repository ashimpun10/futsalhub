import { NavLink,useNavigate } from 'react-router';
import {motion} from 'framer-motion'
import './Header.css'
export default function Header() {
  const navigate=useNavigate()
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
          <button type="submit" className="bg-blue-500 text-white p-2 rounded-r-md " onClick={() => navigate('/')}>
            Search
          </button>
        </div>
        <NavLink to="/login" className="hover:underline p-2">
          Login
        </NavLink>
        <NavLink to="/signup" className="hover:underline p-2">
          Sign Up
        </NavLink>
      </div>
    </>
  );
}
