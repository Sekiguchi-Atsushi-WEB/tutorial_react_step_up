import { Routes, Route, Outlet } from "react-router-dom";
import { Home } from "../Home";
import { Page2 } from "../Page2";
import { Page1Route } from "./Page1Route";

export const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/page1" element={<Outlet />}>
        {Page1Route}
      </Route>
      <Route path="/page2" element={<Page2 />} />
    </Routes>
  );
};
