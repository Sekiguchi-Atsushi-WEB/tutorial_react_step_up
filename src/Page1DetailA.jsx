import { useLocation, useNavigate } from "react-router-dom";

export const Page1DetailA = () => {
  const { state } = useLocation();
  console.log("page1-A:", state);

  const navigate = useNavigate();
  const onClickBack = () => {
    navigate(-1);
  };

  return (
    <div>
      <h1>Page1-詳細Aのページです</h1>
      <button onClick={onClickBack}>戻る</button>
    </div>
  );
};
