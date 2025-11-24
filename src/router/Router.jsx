import { Routes, Route, Outlet } from "react-router-dom";
import { Home } from "../Home";
import { Page1Route } from "./Page1Route";
import { Page2Route } from "./Page2Route";
import { Page404 } from "../Page404";

export const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/page1" element={<Outlet />}>
        {Page1Route}
      </Route>
      <Route path="/page2" element={<Outlet />}>
        {Page2Route}
      </Route>
      {/* 404 エラーページの設定 */}
      {/* 全てのルートの後に配置することが重要 */}
      <Route path="*" element={<Page404 />} />
    </Routes>
  );
};
