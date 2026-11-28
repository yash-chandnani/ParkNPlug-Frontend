"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Field from "@/components/ui/Field";

const VEHICLES = [
  { value: "any", label: "Any vehicle" },
  { value: "car", label: "Car" },
  { value: "suv", label: "SUV" },
  { value: "two", label: "Two wheeler" },
  { value: "ev", label: "EV" },
];

export default function SearchCard() {
  const router = useRouter();
  const [where, setWhere] = useState("");
  const [vehicle, setVehicle] = useState("any");

  const submit = (e) => {
    e.preventDefault();
    const path = vehicle === "ev" ? "/ev" : "/explore";
    const q = where.trim();
    router.push(q ? `${path}?where=${encodeURIComponent(q)}` : path);
  };

  return (
    <form className="search-card" noValidate onSubmit={submit}>
      <div className="search-fields">
        <Field label="Where">
          <input type="text" placeholder="Bodakdev, Ahmedabad" autoComplete="off" value={where} onChange={(e) => setWhere(e.target.value)} />
        </Field>
        <Field label="Vehicle">
          <select value={vehicle} onChange={(e) => setVehicle(e.target.value)}>
            {VEHICLES.map((v) => (
              <option key={v.value} value={v.value}>
                {v.label}
              </option>
            ))}
          </select>
        </Field>
        <button className="btn btn-lime search-go" type="submit">
          Search
        </button>
      </div>
      <p className="search-note mono">No commission · Owners reply directly · Free for everyone</p>
    </form>
  );
}
