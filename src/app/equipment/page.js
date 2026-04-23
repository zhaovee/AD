"use client";

import Navbar from "@/components/equipment/navbar";   // ✅ 正确路径
import EquipmentList from "@/components/equipment/EquipmentList";
import CourseFilter from "@/components/equipment/filters/CourseFilter";
import LocationFilter from "@/components/equipment/filters/LocationFilter";
import { useState } from "react";

export default function EquipmentPage() {
  const [search, setSearch] = useState("");
  const [course, setCourse] = useState("All Courses");
  const [location, setLocation] = useState("All Locations");

  return (
    <>
      {/* ✅ Navbar 不会丢 */}
      <Navbar />

      <div className="bg-[#f3eee7] min-h-screen px-10 py-8">
        {/* 标题 */}
        <p className="text-xs tracking-widest text-gray-500 mb-2">
          LABORATORY BOOKING
        </p>

        <h1 className="text-5xl font-bold mb-8">
          Equipment Catalog
        </h1>

        {/* ✅ 筛选区不会丢 */}
        <div className="flex gap-4 mb-6">
          <input
            placeholder="Search by equipment name or ID..."
            className="flex-1 px-6 py-4 rounded-full border outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <CourseFilter selected={course} setSelected={setCourse} />
          <LocationFilter selected={location} setSelected={setLocation} />
        </div>

        {/* ✅ 数据也会根据筛选变化 */}
        <EquipmentList
          search={search}
          course={course}
          location={location}
        />
      </div>
    </>
  );
}