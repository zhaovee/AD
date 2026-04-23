"use client";

import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  return (
    <div className="flex justify-between items-center px-10 py-4 bg-[#f3eee7] border-b">
      
      {/* 左 */}
      <div className="flex items-center gap-3">
        <div className="bg-pink-600 text-white p-2 rounded-lg">🧪</div>
        <div>
          <p className="font-semibold">Scholarly Lab</p>
          <p className="text-xs text-gray-500">CORE FACILITY</p>
        </div>
      </div>

      {/* 中（导航按钮） */}
      <div className="flex gap-8 text-gray-600">
        
        {/* Equipment */}
        <button
          onClick={() => router.push("/equipment")}
          className="cursor-pointer hover:text-pink-600"
        >
          Equipment
        </button>

        {/* Book a Lab */}
        <button
          onClick={() => router.push("/booking")}
          className="cursor-pointer hover:text-pink-600"
        >
          Book a Lab
        </button>

        {/* Booking Records */}
        <button
          onClick={() => router.push("/records")}
          className="cursor-pointer hover:text-pink-600"
        >
          Booking Records
        </button>

      </div>

      {/* 右 */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-pink-200 flex items-center justify-center">
          👤
        </div>
        <span>User Name</span>
      </div>
    </div>
  );
}