import axios from "axios";
import React, { useEffect, useState } from "react";
import NewsList from "../components/NewsList";
import "../App.css"; // <--- add this
const Home = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchNews = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:5000/api/news");
      setNews(response.data.items || []);
    } catch (error) {
      console.error("Error loading news", error);
    } finally {
      setLoading(false);
    }
  };

  const refreshNews = async () => {
    try {
      setLoading(true);
      await axios.post("http://localhost:5000/api/news/refresh");
      fetchNews();
    } catch (error) {
      console.error("Refresh failed:", error);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  return (
    <div className="p-8 max-w-7xl mx-auto">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            📡 Smart News Analyzer
          </h1>
          <p className="text-gray-500 mt-1">
            Latest categorized & sentiment-analysed news in real time.
          </p>
        </div>

        <button
          onClick={refreshNews}
          className="px-5 py-2.5 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 active:scale-95 transition"
        >
          🔄 Refresh News
        </button>
      </div>

      {/* LOADING INDICATOR */}
      {loading ? (
        <div className="flex justify-center items-center mt-20">
          <div className="animate-spin h-10 w-10 border-4 border-blue-500 border-t-transparent rounded-full"></div>
        </div>
      ) : (
        <NewsList news={news} />
      )}
    </div>
  );
};

export default Home;
