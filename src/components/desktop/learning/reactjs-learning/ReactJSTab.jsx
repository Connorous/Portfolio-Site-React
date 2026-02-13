import { useNavigate } from "react-router-dom";

function ReactJSTab() {
  var navigate = useNavigate();
  function goToPage() {
    navigate("/learning/reactjs");
  }
  return (
    <div className="LearningDropDown">
      <br></br>
      <br></br>
      <br></br>
      <p>
        Having completed my learning with <span>HTML</span>, <span>CSS</span>{" "}
        and <span>JavaScript</span> via the{" "}
        <a href="https://www.theodinproject.com/">Odin Project</a> online
        course, I moved onto the Odin Project's <span>ReactJS</span> section.
        This involved learning the <span>ReactJS</span> framework which is used
        for creating front end web applications called React apps. I've used
        ReactJS to make this website.
      </p>
      <p>
        One of the first ReactJS apps I made was a CV app for entering a
        person's details, education and work experience. Click on any image
        below to see more.
      </p>
      <img
        style={{ cursor: "pointer" }}
        src="/src/assets/reactjs/ReactJS_CV_1.PNG"
        onClick={() => goToPage()}
      ></img>
      <p>
        Another app I made through the course was a memory card game using data
        from the Pokemon API.
      </p>
      <img
        style={{ cursor: "pointer" }}
        src="/src/assets/reactjs/ReactJS_MemCard_1.PNG"
        onClick={() => goToPage()}
      ></img>
      <p>
        Toward the end of the course I made a shopping app, grabbing my data
        from a fake shopping app API.
      </p>
      <img
        style={{ cursor: "pointer" }}
        src="/src/assets/reactjs/ReactJS_Shop_1.PNG"
        onClick={() => goToPage()}
      ></img>
    </div>
  );
}

export default ReactJSTab;
