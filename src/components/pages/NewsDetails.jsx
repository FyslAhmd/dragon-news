import React, { useEffect, useState } from "react";
import Header from "../Header";
import RightAside from "../homelayout/RightAside";
import NewsDetailsCard from "../NewsDetailsCard";
import { useLoaderData, useParams } from "react-router";

const NewsDetails = () => {
  const [news, setNews] = useState({});
  const { id } = useParams();
  const data = useLoaderData();

  useEffect(() => {
    const newsDetail = data.find((singleNews) => singleNews.id == id);
    setNews(newsDetail);
  }, [data, id]);
  return (
    <div>
      <header className="py-3">
        <Header></Header>
      </header>
      <main className="w-11/12 mx-auto grid grid-cols-4 gap-6">
        <section className="col-span-3">
          <h2 className="font-bold mb-5">News Details</h2>
          <NewsDetailsCard news={news}></NewsDetailsCard>
        </section>
        <aside className="">
          <RightAside></RightAside>
        </aside>
      </main>
    </div>
  );
};

export default NewsDetails;
