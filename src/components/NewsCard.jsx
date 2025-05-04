import React from "react";
import { FaEye, FaStar } from "react-icons/fa";
import { FaRegBookmark } from "react-icons/fa6";
import { FiShare2 } from "react-icons/fi";
import { Link } from "react-router";

const NewsCard = ({ item }) => {
  const { id, title, thumbnail_url, details, total_view, rating, author } =
    item;

  const formattedDate = new Date(author.published_date).toLocaleDateString();

  return (
    <div className="card shadow-md rounded-lg">
      <div className="bg-base-200 flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="w-10 rounded-full">
              <img src={author.img} alt={author.name} />
            </div>
          </div>
          <div>
            <p className="font-semibold">{author.name}</p>
            <p className="text-sm text-gray-500">{formattedDate}</p>
          </div>
        </div>
        <button className="text-gray-600 cursor-pointer hover:text-primary flex gap-2">
          <FaRegBookmark />
          <FiShare2 />
        </button>
      </div>

      <div className="p-4">
        <h2 className="font-bold text-lg leading-snug mb-2">{title}</h2>
        <img
          src={thumbnail_url}
          alt={title}
          className="rounded-md mb-3 w-full h-52 object-cover"
        />
        <p className="text-sm text-gray-700">
          {details.slice(0, 150)}...
          <Link to={`/news-details/${id}`} className="text-red-500 font-semibold cursor-pointer">
            {" "}
            Read More
          </Link>
        </p>
      </div>

      <div className="p-4 flex justify-between items-center border-t border-gray-300">
        <div className="flex items-center text-orange-500">
          {Array(5)
            .fill(0)
            .map((_, idx) => (
              <FaStar key={idx} className="text-sm mr-1" />
            ))}
          <span className="text-gray-800 ml-2">{rating.number}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <FaEye /> <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
