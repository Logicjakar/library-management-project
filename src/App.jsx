// App.jsx
import { useState } from "react";
import Navbar from "./Components/Navbar.jsx";
import PopularProducts from "./Pages/Home/PopularProducts.jsx";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="bg-gray-100 dark:bg-gray-900 min-h-screen transition-colors duration-500">
        {/* Navbar */}
        <Navbar dark={dark} setDark={setDark} />

        {/* Popular Products */}
        <PopularProducts />
      </div>
    </div>
  );
}

export default App;
