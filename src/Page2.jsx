import { Link } from "react-router-dom";

export const Page2 = () => {
  return (
    <div>
      <h1>Page2ページです</h1>
      <nav>
        <Link to="/page2/100">UrlParameter</Link>
        <span> </span>
        <Link to="/page2/999?name=sample1&address=tokyo">QueryParameter</Link>
      </nav>
    </div>
  );
};
