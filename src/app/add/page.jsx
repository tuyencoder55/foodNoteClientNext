"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

// ⚙️ Nếu NEXT_PUBLIC_API_URL = "https://foodnoteserver.onrender.com/"
// thì API = "https://foodnoteserver.onrender.com/api/restaurants"
const API = `${process.env.NEXT_PUBLIC_API_URL}/api/restaurants`;

export default function AddRestaurant() {
  const [form, setForm] = useState({
    name: "",
    address: "",
    mapUrl: "",
    rating: "Ổn áp",
    note: "",
  });
  const [menuImage, setMenuImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  // 🖊️ Cập nhật input form
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // 📤 Gửi form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) =>
        formData.append(key, value)
      );
      if (menuImage) formData.append("menuImage", menuImage);

      // 🧠 Log test URL cho chắc
      console.log("POST to:", API);

      const res = await axios.post(API, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("✅ Thêm quán ăn thành công!");
      console.log("Server response:", res.data);

      router.push("/");
    } catch (err) {
      console.error("❌ Lỗi thêm quán ăn:", err);
      setError(
        err.response?.data?.message ||
          "Không thể thêm quán ăn (kiểm tra URL API hoặc server)."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 p-5 max-w-md mx-auto"
    >
      <h2 className="text-xl font-semibold text-center mb-2">
        🥢 Thêm quán ăn mới
      </h2>

      <input
        name="name"
        placeholder="Tên quán ăn"
        className="border p-2 rounded"
        onChange={handleChange}
        required
      />

      <input
        name="address"
        placeholder="Địa chỉ"
        className="border p-2 rounded"
        onChange={handleChange}
        required
      />

      <input
        name="mapUrl"
        placeholder="Link Google Map"
        className="border p-2 rounded"
        onChange={handleChange}
        required
      />

      <select
        name="rating"
        className="border p-2 rounded"
        value={form.rating}
        onChange={handleChange}
      >
        <option>Ăn ngon</option>
        <option>Ổn áp</option>
        <option>Tạm được</option>
        <option>Không ngon</option>
      </select>

      <textarea
        name="note"
        placeholder="Ghi chú (nếu có)"
        className="border p-2 rounded"
        onChange={handleChange}
      />

      <input
        type="file"
        onChange={(e) => setMenuImage(e.target.files[0])}
        accept="image/*"
      />

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        disabled={loading}
        className="bg-orange-500 text-white p-2 rounded hover:bg-orange-600 transition"
      >
        {loading ? "Đang lưu..." : "Lưu"}
      </button>
    </form>
  );
}
