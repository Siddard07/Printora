
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/customer/Home";
import Dashboard from "./pages/shopkeeper/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shopkeeper" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
