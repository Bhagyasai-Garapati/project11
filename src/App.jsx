import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { KnowledgeProvider } from "./context";
import { Home, Detail } from "./pages";
import "./styles.css";
import "./App.css";


function Layout({ children }) {
  return (
    <div>
      <nav>
        <h2>Knowledge Hub</h2>
        <Link to="/">Home</Link>
      </nav>
      {children}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <KnowledgeProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/item/:id" element={<Detail />} />
          </Routes>
        </Layout>
      </KnowledgeProvider>
    </BrowserRouter>
  );
}