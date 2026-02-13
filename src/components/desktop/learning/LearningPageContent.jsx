import LearningDropDownManager from "./LearningDropDownManager";
import { useEffect } from "react";
import "./Learning.css";

function LearningPageContent({ uuidFromUuidV4 }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className="LearningPageContent">
        <br></br>
        <h1 className="Learning">My Learning</h1>
        <br></br>
        <p style={{ margin: "2%", fontSize: "20px" }}>
          I've studied a lot of different things including Python, MySQL, Java,
          C#, etc. Click on one of the tabs below to see more info.
        </p>
        <br></br>
        <LearningDropDownManager
          uuidFromUuidV4={uuidFromUuidV4}
        ></LearningDropDownManager>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
      </div>
    </>
  );
}

export default LearningPageContent;
