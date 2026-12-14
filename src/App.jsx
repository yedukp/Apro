import Navbar from "./components/Navbar";
import "./App.css";
import Hero from "./components/Hero";
import Products from "./components/Products";

export default function App() {
  return (
    <div className="page">
      <div className="frame">
        <Navbar />
        <Hero />
        <Products />
      </div>
    </div>
  );
}