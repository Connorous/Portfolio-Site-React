import NodeJSInventoryManagmentAppContent from "./NodeJSInventoryManagmentAppContent";
import NodeJSClubMessageBoardAppContent from "./NodeJSClubMessageBoardAppContent";
import NodeJSFileDriveAppContent from "./NodeJSFileDriveAppContent";
import NodeJSBlogPostAppContent from "./NodeJSBlogPostAppContent";
import { useState, useRef, useEffect } from "react";
import "../Learning.css";

function NodeJSLearningPageContent() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  var ref1 = useRef();
  var ref2 = useRef();
  var ref3 = useRef();
  var ref4 = useRef();

  var [dropdowns, setDropdowns] = useState([
    { index: 0, open: false, ycoor: null },
    { index: 1, open: false, ycoor: null },
    { index: 2, open: false, ycoor: null },
    { index: 3, open: false, ycoor: null },
  ]);

  useEffect(() => {
    if (dropdowns[0].ycoor == null || dropdowns[1].ycoor == null) {
      var position1 = null;
      var position2 = null;
      var position3 = null;
      var position4 = null;
      if (ref1.current && dropdowns[0].ycoor == null) {
        position1 = ref1.current.getBoundingClientRect().y;
      }
      if (ref2.current && dropdowns[1].ycoor == null) {
        position2 = ref2.current.getBoundingClientRect().y;
      }
      if (ref3.current && dropdowns[2].ycoor == null) {
        position3 = ref3.current.getBoundingClientRect().y;
      }
      if (ref3.current && dropdowns[2].ycoor == null) {
        position4 = ref3.current.getBoundingClientRect().y;
      }
      setDropdowns([
        { index: 0, open: false, ycoor: position1 },
        { index: 1, open: false, ycoor: position2 },
        { index: 2, open: false, ycoor: position3 },
        { index: 3, open: false, ycoor: position4 },
      ]);
    }
  }, []);

  function OpenDropDown(index) {
    var currentdropdown = dropdowns[index];
    if (currentdropdown.open == false) {
      setDropdowns(
        dropdowns.map((dropdown) => {
          if (dropdown.index === currentdropdown.index) {
            return {
              ...dropdown,
              open: true,
            };
          } else {
            return {
              ...dropdown,
              open: false,
            };
          }
        })
      );
    } else {
      setDropdowns(
        dropdowns.map((dropdown) => {
          return {
            ...dropdown,
            open: false,
          };
        })
      );
    }
    if (currentdropdown.ycoor != null) {
      window.scrollTo(0, currentdropdown.ycoor - 30);
    }
  }

  return (
    <>
      <div className="SpecificLearningPageContent">
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignContent: "center",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <h1>NodeJS Learning</h1>
          <img
            src="/src/assets/nodejs/nodejs-icon-svgrepo-com.svg"
            style={{
              borderRadius: "10px",
              width: "10%",
              border: "none",
              outline: "none",
            }}
          ></img>{" "}
        </div>
        <p>
          Having completed my learning with <span>HTML</span>, <span>CSS</span>{" "}
          and <span>JavaScript</span> and <span>ReactJS</span> via{" "}
          <a href="https://www.theodinproject.com/">Odin Project</a> online
          course, I moved onto the Odin Project's <span>NodeJS</span> section.
          This involved learning the <span>NodeJS Express</span> framework which
          is used for creating fullstack or backend applications.
        </p>
        <br></br>
        <p>
          Originally the Odin project's <span>NodeJS</span> section focused on
          making <span>Express</span> apps which used <span>MongoDB</span>{" "}
          databases, as <span>MongoDB</span> is written in <span>NodeJS</span>{" "}
          and connects to <span>NodeJS</span> apps quite well. To learn how to
          use <span>MongoDB</span> the Odin Project directed me to complete the{" "}
          <a href="https://learn.mongodb.com/learn/learning-path/introduction-to-mongodb">
            MongoDB Introductory Course
          </a>
          . To get starting with making fullstack <span>NodeJS</span> apps, the
          Odin Project directed me to this MDN Local Library Express App
          Tutorial which involved making an <span>Express</span> app which
          connected to a <span>MongoDB</span> database and used a library called{" "}
          <span>Jade</span> for views. The <span>Express</span> app used a Model
          View Controller architecture with files for each database collection
          defining each model, <span>EJS</span> for views and controller classes
          defining methods for routes to call which return views or other
          values.
        </p>
        <p>
          Click on the tab below to see an simple inventory managment app I made
          with <span>NodeJS</span> and <span>Jade</span>.
        </p>
        <h3
          className="PageDropDownTitle"
          ref={ref1}
          onClick={() => {
            OpenDropDown(0);
          }}
        >
          NodeJS Inventory Managment App
        </h3>
        {dropdowns[0].open === true ? (
          <>
            <NodeJSInventoryManagmentAppContent></NodeJSInventoryManagmentAppContent>
          </>
        ) : (
          <></>
        )}
        <br></br>
        <p>
          Click on the tab below to see a club message board app I made with one{" "}
          <span>NodeJS</span> and <span>Jade</span>.
        </p>
        <h3
          className="PageDropDownTitle"
          ref={ref2}
          onClick={() => {
            OpenDropDown(1);
          }}
        >
          NodeJS Club Message Board App
        </h3>
        {dropdowns[1].open === true ? (
          <>
            <NodeJSClubMessageBoardAppContent></NodeJSClubMessageBoardAppContent>
          </>
        ) : (
          <></>
        )}
        <br></br>
        <p>
          Click on the tab below to see a file drive app I made with one{" "}
          <span>NodeJS</span> and <span>Jade</span>.
        </p>
        <h3
          className="PageDropDownTitle"
          ref={ref3}
          onClick={() => {
            OpenDropDown(2);
          }}
        >
          NodeJS File Drive App
        </h3>
        {dropdowns[2].open === true ? (
          <>
            <NodeJSFileDriveAppContent></NodeJSFileDriveAppContent>
          </>
        ) : (
          <></>
        )}
        <br></br>
        <p>
          Click on the tab below to see a blog post app I made with one{" "}
          <span>NodeJS</span> backend and two <span>ReactJS</span> frontends.
        </p>
        <h3
          className="PageDropDownTitle"
          ref={ref4}
          onClick={() => {
            OpenDropDown(3);
          }}
        >
          NodeJS Blog Post App
        </h3>
        {dropdowns[3].open === true ? (
          <>
            <NodeJSBlogPostAppContent></NodeJSBlogPostAppContent>
          </>
        ) : (
          <></>
        )}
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
        <br></br>
        <br></br>
        <br></br>
        <br></br>
      </div>
    </>
  );
}

export default NodeJSLearningPageContent;
