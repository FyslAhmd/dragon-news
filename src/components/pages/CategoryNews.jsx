import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import NewsCard from "../NewsCard";

const CategoryNews = () => {
  const [news, setNews] = useState([]);
  const { id } = useParams();
  const data = useLoaderData();

  useEffect(() => {
    if (id == 0) {
      setNews(data);
      return;
    } else if (id == 1) {
      const filteredNews = data.filter(
        (news) => news.others.is_today_pick == true
      );
      setNews(filteredNews);
      return;
    }

    const filteredNews = data.filter(
      (news) => news.category_id === parseInt(id)
    );
    setNews(filteredNews);
  }, [data, id]);
  return (
    <div className="grid grid-cols-1 gap-5">
      {news.map((item) => (
        <NewsCard key={item.id} item={item}></NewsCard>
      ))}
    </div>
  );
};

export default CategoryNews;
