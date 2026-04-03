import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/home";
import About from "./pages/about";
import Blog from "./pages/blog";
import Product from "./pages/product";
import Contact from "./pages/contact";
import Error405 from "./pages/Error405";   

import Header from "./components/header";
import "./styles/style.css";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/product" element={<Product />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/405" element={<Error405 />} />

      </Routes>
    </BrowserRouter>
  );
}


