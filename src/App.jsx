import { BrowserRouter, Link, Routes, Route, Outlet } from "react-router-dom";
import { Home } from "./Home";
import { Page1 } from "./Page1";
import { Page2 } from "./Page2";
import { Page1DetailA } from "./Page1DetailA";
import { Page1DetailB } from "./Page1DetailB";

export default function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <nav>
          <Link to="/">Home</Link>
          <span> </span>
          <Link to="/page1">Page1</Link>
          <span> </span>
          <Link to="/page2">Page2</Link>
        </nav>
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/page1" element={<Outlet />}>
          <Route index element={<Page1 />} />
          <Route path="detail-a" element={<Page1DetailA />} />
          <Route path="detail-b" element={<Page1DetailB />} />
        </Route>
        <Route path="/page2" element={<Page2 />} />
      </Routes>
    </BrowserRouter>
  );
}
