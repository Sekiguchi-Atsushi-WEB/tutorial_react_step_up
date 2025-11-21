import { BrowserRouter, Link } from "react-router-dom";
import { Router } from "./router/Router";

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
      <Router />
    </BrowserRouter>
  );
}
