import React, { useEffect, useState } from "react";
import ItemCard from "../components/ItemCard";
import "./Home.css";

const Home = ({ items, searchQuery }) => {
  const [filteredItems, setFilteredItems] = useState(items);

  useEffect(() => {
    const lowerCaseQuery = searchQuery.toLowerCase().trim();
    const filteredResults = items.filter((item) => {
      return (
        item.name.toLowerCase().includes(lowerCaseQuery) ||
        item.location.toLowerCase().includes(lowerCaseQuery) ||
        item.date.includes(lowerCaseQuery)
      );
    });

    setFilteredItems(filteredResults);
  }, [searchQuery, items]);

  const foundItems = filteredItems.filter((item) => item.type === "Found");
  const lostItems = filteredItems.filter((item) => item.type === "Lost");

  return (
    <div className="dashboard">
      {/* Sidebar Section */}
      <aside className="sidebar">
        <h1>Lost & Found</h1>
        <ul>
          <li><a href="#found-section">Found Items</a></li>
          <li><a href="#lost-section">Lost Items</a></li>
        </ul>
      </aside>

      {/* Main Content Section */}
      <main className="content">
        <section id="found-section" className="section">
          <h2>Found Items</h2>
          <div className="items-grid">
            {foundItems.length > 0 ? (
              foundItems.map((item) => <ItemCard key={item.id} item={item} />)
            ) : (
              <p>No found items available.</p>
            )}
          </div>
        </section>

        <section id="lost-section" className="section">
  <h2>Lost Items ({lostItems.length})</h2>
  <div className="items-grid">
    {lostItems.length > 0 ? (
      lostItems.map((item) => <ItemCard key={item.id} item={item} />)
    ) : (
      <p>No lost items available.</p>
    )}
  </div>
</section>

      </main>
    </div>
  );
};

export default Home;
