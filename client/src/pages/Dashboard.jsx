import { useEffect, useState } from "react";
import axios from "axios";
import Hero from "../components/dashboard/Hero";
import SearchSection from "../components/dashboard/SearchSection";
import RecentPosts from "../components/dashboard/RecentPosts";

function Dashboard() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState("");
  useEffect(() => {
    fetchItems();
}, [search, category, type]);

  const fetchItems = async () => {
    try {
    const res = await axios.get("http://localhost:5000/api/items", {
  params: {
    search,
    category,
    type,
  },
});
      setItems(res.data.items);
    } catch (error) {
      console.error("Error fetching items:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-lg font-medium text-slate-600">
          Loading items...
        </h2>
      </div>
    );
  }

  return (
    <>
      
      <Hero />
      <SearchSection
  search={search}
  setSearch={setSearch}
  category={category}
  setCategory={setCategory}
  type={type}
  setType={setType}
/>
      <RecentPosts items={items} />
    </>
  );
}

export default Dashboard;