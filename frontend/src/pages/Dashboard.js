import React, { useEffect, useState } from "react";
import API from "../services/api";
import NewsCard from "../components/NewsCard";
import Navbar from "../components/Navbar";
import "../styles.css";

export default function Dashboard() {
  const [list, setList] = useState([]);
  const [selectedMinistry, setSelectedMinistry] = useState("All");

  async function load() {
    const res = await API.get("/news");
    setList(res.data.items);
  }

  useEffect(() => {
    load();
  }, []);

  // ❌ Ministries to remove
  const UNWANTED = ["Home Affairs", "Labour", "General"];

  // 🔥 Clean ministry list
  const ministries = [
    ...new Set(
      list
        .map((n) => n.ministry || "General")
        .filter((m) => !UNWANTED.includes(m))
    ),
  ];

  // 🔥 Filter news by selected ministry
  const filteredList =
    selectedMinistry === "All"
      ? list
      : list.filter(
          (n) => (n.ministry || "General") === selectedMinistry
        );

  return (
   <div className="dashboard-wrapper">


      {/* Header */}
      <div className="dash-header">
        <h2>Latest News</h2>
        <button onClick={load}>Refresh</button>
      </div>

      {/* ⭐ Sticky Ministry Navbar */}
      <Navbar
        ministries={ministries}
        selectedMinistry={selectedMinistry}
        onSelect={setSelectedMinistry}
      />

      {/* News Grid */}
      <div className="news-grid">
        {filteredList.map((n) => (
          <NewsCard key={n._id} item={n} />
        ))}
      </div>

    </div>
  );
}
