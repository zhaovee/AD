"use client";

import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/supabaseClient";

export default function LocationFilter({ selected, setSelected }) {
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();

    async function fetchLocations() {
      const { data } = await supabase
        .from("equipment")
        .select("location");

      const unique = [
        ...new Set(data.map(i => i.location).filter(Boolean))
      ];

      setLocations(unique);
    }

    fetchLocations();
  }, []);

  return (
    <select
      value={selected || ""}
      onChange={(e) => setSelected(e.target.value || null)}
      className="px-5 py-4 rounded-full border"
    >
      <option value="">All Locations</option>

      {locations.map((l, i) => (
        <option key={i} value={l}>
          {l}
        </option>
      ))}
    </select>
  );
}