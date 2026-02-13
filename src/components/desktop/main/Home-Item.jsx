import { useNavigate } from "react-router-dom";

function HomeItem({ title, imageurl, description, url }) {
  var navigate = useNavigate();
  function goToPage() {
    navigate(url);
  }
  return (
    <div
      onClick={() => goToPage()}
      className="home-item"
    >
      <h2>{title}</h2>
      <img src={imageurl}></img>
      <p>{description}</p>
    </div>
  );
}

export default HomeItem;
