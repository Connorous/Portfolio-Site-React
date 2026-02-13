import { useNavigate } from "react-router-dom";

function HtmlCssJsTab() {
  var navigate = useNavigate();
  function goToPage() {
    navigate("/learning/html-css-js");
  }

  return (
    <div className="LearningDropDown">
      <br></br>
      <br></br>
      <br></br>
      <p>
        To study more about <span>HTML</span>, <span>CSS</span> and{" "}
        <span>JavaScript</span> I went through the course on the{" "}
        <a href="https://www.theodinproject.com/">Odin Project</a> website.
      </p>
      <p>
        The course mostly covered skills with css attributes such as flex and
        grid. Resizing things to fit page sizes. Click on an image to see more.
      </p>
      <img
        style={{ cursor: "pointer" }}
        src="/src/assets/html-css/foundations_landingpage1.PNG"
        onClick={() => goToPage()}
      ></img>
      <img
        style={{ cursor: "pointer" }}
        src="/src/assets/html-css/foundations_landingpage5.PNG"
        onClick={() => goToPage()}
      ></img>
      <p>Here is an example of a simple dashboard I made:</p>
      <img
        style={{ cursor: "pointer" }}
        src="/src/assets/html-css/intermediatehtml_dashboard.PNG"
        onClick={() => goToPage()}
      ></img>
      <p>
        One of the things I made with Javascript involved a basic calcuator:
      </p>
      <img
        style={{ width: "40%", cursor: "pointer" }}
        src="/src/assets/javascript/foundations_calculator2.PNG"
        onClick={() => goToPage()}
      ></img>
    </div>
  );
}

export default HtmlCssJsTab;
