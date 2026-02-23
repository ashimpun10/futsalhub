import type { ReactElement } from "react";
import homeImage from "../../assets/images/home.webp";
export default function UpperPart(): ReactElement {
  return (
      <div className="flex flex-row  bg-gray-300 w-screen justify-around px-5 py-15 flex-wrap gap-10">
        <div className="flex flex-col gap-5">
          <h1 className="font-bold text-2xl text-green-600">
            Welcome to futsalhub!
          </h1>
          <h2 className="text-6xl font font-extrabold">
            Find and{" "}
            <span className="text-green-600">
              book <br></br>the best
            </span>{" "}
            futsal<br></br>courts in Nepal
          </h2>
        </div>
        <img
          src={homeImage}
          alt="Futsal Image"
          className="h-64  object-cover ml-10 rounded-lg w-2/5 "
        />
      </div>
  );
}