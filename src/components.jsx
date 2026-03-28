import React from "react";
import { Link } from "react-router-dom";

export function SearchBar({ value, onChange }) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search..."
    />
  );
}

export function Item({ item }) {
  return (
    <div className="card">
      <Link to={`/item/${item.id}`}>
        <h3>{item.title}</h3>
      </Link>
      <p>{item.category}</p>
    </div>
  );
}