import { useNavigate } from "react-router-dom";

function NodeJSTab() {
  var navigate = useNavigate();
  function goToPage() {
    navigate("/learning/nodejs");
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
        course, I moved onto the Odin Project's <span>NodeJS</span> section.
        This involved learning the <span>NodeJS Express</span> framework which
        is used for creating backend applications and fullstack web
        applications.
      </p>
      <p>
        One thing I made early on was a fullstack app that managed items. Click
        on an image to see more.
      </p>
      <img
        style={{ cursor: "pointer" }}
        src="/src/assets/nodejs/NodeJS_Inventory_3.PNG"
        onClick={() => goToPage()}
      ></img>
      <p>
        Later on I made an NodeJS API and two seperate ReactJS apps, with
        different logins for different users. One app allowed users to view
        posts, and the other allowed them to make posts. All the data was
        grabbed from the one NodeJS API.
      </p>
      <img
        style={{ cursor: "pointer" }}
        src="/src/assets/nodejs/NodeJS_BlogApp14.PNG"
        onClick={() => goToPage()}
      ></img>
      <br></br>
      <br></br>
      <br></br>
      <img
        style={{ cursor: "pointer" }}
        src="/src/assets/nodejs/NodeJS_BlogApp22.PNG"
      ></img>
      <p>
        I also made a file drive app. This was a fullstack NodeJS app, it stored
        files in my database as bytes
      </p>
      <img
        style={{ width: "50%", cursor: "pointer" }}
        src="/src/assets/nodejs/NodeJS_FileDrive_4.PNG"
        onClick={() => goToPage()}
      ></img>
    </div>
  );
}

export default NodeJSTab;
