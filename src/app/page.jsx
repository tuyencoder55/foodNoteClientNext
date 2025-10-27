"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import RestaurantCard from "../components/RestaurantCard";
import Link from "next/link";

const API = process.env.NEXT_PUBLIC_API_URL + "/api/restaurants";

export default function Home() {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    axios
      .get(API)
      .then((res) => setRestaurants(res.data))
      .catch((err) => console.error("Lỗi load danh sách:", err));
  }, []);

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4">Danh sách quán ăn 🍴</h1>

      <Link
        href="/add"
        className="inline-block bg-green-500 text-white px-3 py-2 rounded mb-3"
      >
        ➕ Thêm quán mới
      </Link>

      <div className="grid gap-4">
        {restaurants.map((r) => (
          <RestaurantCard key={r._id} data={r} />
        ))}
      </div>
    </div>
  );
}
