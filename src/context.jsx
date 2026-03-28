import React, { createContext, useState } from "react";

export const KnowledgeContext = createContext();

export function KnowledgeProvider({ children }) {
  const [search, setSearch] = useState("");
  const [data, setData] = useState([]);

  return (
    <KnowledgeContext.Provider value={{ search, setSearch, data, setData }}>
      {children}
    </KnowledgeContext.Provider>
  );
}