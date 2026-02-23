import type { ReactElement } from "react";
import { useNavigate } from "react-router";
import banglamukhiImage from "../../assets/images/banglamukhifutsal.webp";
import bookmarkImage from "../../assets/images/icons/bookmark.png";
import starImage from "../../assets/images/icons/star.png";

export default function TopRated(): ReactElement {
  const navigate = useNavigate();
  return (
    <div className="p-5 flex flex-col">
      <h1 className="text-3xl font-bold mb-4">Top Rated Futsal Courts</h1>
      <div className="grid grid-cols-1 p-5 md:grid-cols-4  gap-4">
        <div className=" rounded-lg shadow-md pb-3 relative">
          <img
            src={banglamukhiImage}
            alt="Court 1"
            className="w-full object-cover rounded-md mb-2"
          />
          <h2 className="text-lg font-bold text-center">Banglamukhi Futsal</h2>
          <p className="pl-5">
            Rating: 4.8/5{" "}
            <img src={starImage} alt="Star Rating" className="w-4 h-4 inline" />
            
          </p>
          <p className="pl-5">Contact no: 01712345678</p>
          <p className="pl-5">Address: 123 Main Street, City</p>
          <p className="pl-5">Rate: Rs. 1500/hr</p>
          <button
            className="absolute top-2 right-2 hover:scale-125"
            onClick={() => {
              navigate("/favourites");
            }}
          >
            <img src={bookmarkImage} alt="Bookmark" className="w-6 h-6 bookmark" />
          </button>
          <button className="bg-blue-500 text-white px-4 py-2 rounded-md mt-2 ml-5">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
