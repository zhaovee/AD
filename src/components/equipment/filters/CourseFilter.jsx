"use client";

import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/supabaseClient";

export default function CourseFilter({ selected, setSelected }) {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();

    async function fetchCourses() {
      const { data } = await supabase
        .from("equipment")
        .select("course");

      const unique = [
        ...new Set(data.map(i => i.course).filter(Boolean))
      ];

      setCourses(unique);
    }

    fetchCourses();
  }, []);

  return (
    <select
      value={selected || ""}
      onChange={(e) => setSelected(e.target.value || null)}
      className="px-5 py-4 rounded-full border"
    >
      {/* ✅ 用空字符串代表全部 */}
      <option value="">All Courses</option>

      {courses.map((c, i) => (
        <option key={i} value={c}>
          {c}
        </option>
      ))}
    </select>
  );
}