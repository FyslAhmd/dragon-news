import React from "react";
import { Link } from "react-router";

const NewsDetailsCard = ({ news }) => {
  const { title, image_url, details, category_id } = news;
  return (
    <div className="space-y-5">
      <img
        className="w-full h-80 object-cover rounded-xl"
        src={image_url}
        alt=""
      />
      <h1 className="text-2xl font-medium">{title}</h1>
      <p className="text-justify">{details}</p>
      <Link className="btn btn-secondary" to={`/category/${category_id}`}>All News in this category</Link>
    </div>
  );
};

export default NewsDetailsCard;
