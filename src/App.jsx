import React from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import { ToastContainer } from "react-toastify";
import LandinPage from "./pages/LandinPage";
import Headline from "./pages/Headline";
import TrendingNews from "./pages/TrendingNews";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandinPage />} />
        <Route path="/top-headlines" element={<Headline />} />
        <Route path="/trending-news" element={<TrendingNews />} />
      </Routes>
      <ToastContainer />
    </div>
  );
};

export default App;
