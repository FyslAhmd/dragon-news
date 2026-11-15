import React, { use } from "react";
import { NavLink } from "react-router";

const categoryPromise = fetch("/categories.json").then((res) => res.json());

const Categories = () => {
  const categories = use(categoryPromise);

  return (
    <div>
      <h1 className="font-bold">All Categories</h1>
      
      <div className="grid grid-cols-1 mt-5 gap-3">
        {categories.map((category) => (
          <NavLink key={category.id} to={`/category/${category.id}`} className='btn bg-white border-none shadow-none hover:bg-base-200 font-semibold text-accent'>{category.name}</NavLink>
        ))}
      </div>
    </div>
  );
};

export default Categories;
