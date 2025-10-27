import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import Home from "./Home";
import Navbar from "./Navbar";
import { Route, Routes } from "react-router-dom";
import About from "./About";
import Contact from "./Contact";
import pbSpace from "./Context";
import Footer from "./Footer";
import Shop from "./Shop";
import Testimony from "./Testimony";
import Cart from "./Cart";
import Blog from "./Blog";

function App() {
  const [cart, setCart] = useState(["me", "you"]);

  return (
    <>
      <pbSpace.Provider value={[CaretPosition, setCart]}>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="blog" element={<Blog />} />
          <Route path="/about" element={<About />} />
          <Route path="/testimony" element={<Testimony />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
        <Footer />
      </pbSpace.Provider>
    </>
  );
}

export default App;
