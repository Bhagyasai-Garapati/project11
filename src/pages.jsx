import React, { useContext, useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import { KnowledgeContext } from "./context";
import { SearchBar, Item } from "./components";

export function Home() {
  const { search, setSearch, data, setData } = useContext(KnowledgeContext);

  const sampleData = [
    { id: 1, title: "React Basics", body: "Learn components, JSX", category: "Frontend" },
    { id: 2, title: "CSS Flexbox", body: "Layout system", category: "Frontend" },
    { id: 3, title: "Node.js", body: "Backend runtime", category: "Backend" },
    { id: 4, title: "Express.js", body: "Server framework", category: "Backend" },
    { id: 5, title: "MongoDB", body: "NoSQL database", category: "Database" },
    { id: 6, title: "SQL Basics", body: "Structured queries", category: "Database" }
  ];

  useEffect(() => {
    setData(sampleData);
  }, []);

  const filtered = useMemo(() => {
    return data.filter(item =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [data, search]);

  return (
    <div>
      <SearchBar value={search} onChange={setSearch} />
      <div className="grid">
        {filtered.map(item => (
          <Item key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export function Detail() {
  const { id } = useParams();
  const { data } = useContext(KnowledgeContext);

  const item = data.find(d => d.id === Number(id));

  if (!item) return <p>No Data Found</p>;

  return (
    <div>
      <h2>{item.title}</h2>
      <p><b>Category:</b> {item.category}</p>
      <p>{item.body}</p>
    </div>
  );
}