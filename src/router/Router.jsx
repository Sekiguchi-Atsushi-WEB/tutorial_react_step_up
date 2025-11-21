import { Routes, Route, Outlet } from "react-router-dom";
import { Home } from "../Home";
import { Page1Route } from "./Page1Route";
import { Page2 } from "../Page2";
import { UrlParameter } from "../UrlParameter";

export const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/page1" element={<Outlet />}>
        {Page1Route}
      </Route>
      <Route path="/page2" element={<Outlet />}>
        <Route index element={<Page2 />} />
        <Route path=":id" element={<UrlParameter />} />
      </Route>
    </Routes>
  );
};
