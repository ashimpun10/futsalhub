import type { ReactElement } from "react";
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";


import { axiosClient } from "../../lib/api";
import bookmarkImage from "../../assets/images/icons/bookmark.png";
import starImage from "../../assets/images/icons/star.png";

interface courtInterface{
  id: number;
  name: string;
  rating: number;
  phone_number: string;
  address: string;
  rate: number;
  image:string;
  book:boolean;
}

export default function TopRated(): ReactElement {
  const navigate = useNavigate();
  const [topRatedCourts, setTopRatedCourts] = useState([]);

  useEffect(() => {
    const fetchTopRatedCourts = async () => {
      try {
        const response = await axiosClient.get("/courts/toprated");
        console.log(response.data[0]);
        setTopRatedCourts(response.data);
      } catch (error) {
        console.error("Error fetching top-rated courts:", error);
      }
    };

    fetchTopRatedCourts();
  }, []);

  return (
    <div className="p-5 flex flex-col">
      <h1 className="text-3xl font-bold mb-4">Top Rated Futsal Courts</h1>
      <div className="grid grid-cols-1 p-5 md:grid-cols-3 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {topRatedCourts?.map((court: courtInterface) => (
          <div className=" rounded-lg shadow-md pb-3 relative mb-4" key={court.id} >
          <img
            src={`http://localhost:3000/${court.image}`}
            alt="Court 1"
            className="w-full object-cover rounded-md mb-2"
          />
          <h2 className="text-lg font-bold text-center">{court.name}</h2>
          <p className="pl-5">
            Rating: {court.rating}{" "}
            <img src={starImage} alt="Star Rating" className="w-4 h-4 inline" />
            
          </p>
          <p className="pl-5">Contact no: {court.phone_number}</p>
          <p className="pl-5">Address: {court.address}</p>
          <p className="pl-5">Rate: Rs. {court.rate}/hr</p>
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
        ))}
      </div>
    </div>
  );
}
