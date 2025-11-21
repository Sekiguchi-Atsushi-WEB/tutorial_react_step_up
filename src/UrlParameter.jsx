import { useParams, useSearchParams } from "react-router-dom";

export const UrlParameter = () => {
  const { id } = useParams();

  const [searchParams] = useSearchParams();
  const name = searchParams.get("name");
  const address = searchParams.get("address");

  return (
    <div>
      <h1>UrlParameterページです</h1>
      <p>URLパラメータは{id}です</p>
      {name && <p>nameは{name}です</p>}
      {address && <p>addressは{address}です</p>}
    </div>
  );
};
