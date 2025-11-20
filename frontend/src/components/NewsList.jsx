import React from "react";
import NewsCard from "./NewsCard";
import "../App.css";

const NewsList = ({ news }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
      {news && news.length > 0 ? (
        news.map((item, index) => <NewsCard key={index} item={item} />)
      ) : (
        <p className="text-center text-gray-600">No news found</p>
      )}
    </div>
  );
};

export default NewsList;
