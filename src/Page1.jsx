import { Link, useNavigate } from "react-router-dom";

export const Page1 = () => {
  const arr = [...Array(100).keys()];
  console.log("page1:", arr);

  const navigate = useNavigate();
  const onClickDetailA = () => {
    navigate("/page1/detail-a");
  };
  const onClickDetailAWithState = () => {
    navigate("/page1/detail-a", { state: [100, 200, 300] });
  };

  return (
    <div>
      <h1>Page1ページです</h1>
      <nav>
        <Link to="/page1/detail-a" state={arr}>
          詳細A
        </Link>
        <span> </span>
        <Link to="/page1/detail-b">詳細B</Link>
        <br />
        <button onClick={onClickDetailA}>詳細A</button>
        <span> </span>
        <button onClick={onClickDetailAWithState}>詳細A(state付き)</button>
      </nav>
    </div>
  );
};
