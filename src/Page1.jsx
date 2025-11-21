import { Link, Outlet } from "react-router-dom";

export const Page1 = () => {
  return (
    <div>
      <h1>Page1ページです</h1>
      <nav>
        <Link to="/page1/detail-a">詳細A</Link>
        <span> </span>
        <Link to="/page1/detail-b">詳細B</Link>
      </nav>
      <Outlet />
    </div>
  );
};
