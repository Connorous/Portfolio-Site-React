import { useState } from "react";
import LearningDropDownTab from "./LearningDropDownTab";
import JavaTab from "./JavaTab";
import PythonTab from "./PythonTab";
import DatabaseProgrammingTab from "./DatabaseProgrammingTab";
import CSharpTab from "./csharplearning/CSharpTab";
import HtmlCssJsTab from "./html-css-learning/HTML-CSS-JSTab";
import ReactJSTab from "./reactjs-learning/ReactJSTab";
import NodeJSTab from "./nodejs-learning/NodeJSTab";

function LearningDropDownManager({ uuidFromUuidV4 }) {
  var [learningdropdowns, setLearningdropdowns] = useState([
    {
      index: 0,
      title: "Java Learning",
      open: false,
      ycoor: null,
      icon: "/src/assets/java/java-icon.svg",
    },
    {
      index: 1,
      title: "Python Learning",
      open: false,
      ycoor: null,
      icon: "/src/assets/python-svgrepo-com.svg",
    },
    {
      index: 2,
      title: "Database Programming Learning",
      open: false,
      ycoor: null,
      icon: "/src/assets/postgresql-logo-svgrepo-com.svg",
    },
    {
      index: 3,
      title: "C# Learning",
      open: false,
      ycoor: null,
      icon: "/src/assets/csharp/csharp.svg",
    },
    {
      index: 4,
      title: "HTML, CSS and Javascript Learning",
      open: false,
      ycoor: null,
      icon: "/src/assets/html-css/html5-01-svgrepo-com.svg",
    },
    {
      index: 5,
      title: "ReactJS Learning",
      open: false,
      ycoor: null,
      icon: "/src/assets/reactjs/react-svgrepo-com.svg",
    },
    {
      index: 6,
      title: "NodeJS Learning",
      open: false,
      ycoor: null,
      icon: "/src/assets/nodejs/nodejs-icon-svgrepo-com.svg",
    },
  ]);

  function UpdateOpen(index) {
    var currentdropdown = learningdropdowns[index];
    if (currentdropdown.open == false) {
      setLearningdropdowns(
        learningdropdowns.map((dropdown) => {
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
      setLearningdropdowns(
        learningdropdowns.map((dropdown) => {
          return {
            ...dropdown,
            open: false,
          };
        })
      );
    }
    window.scrollTo(0, currentdropdown.ycoor - 90);
  }

  function ProvideYCoordinates(index, ycoor) {
    var currentdropdown = learningdropdowns[index];
    if (currentdropdown.ycoor == null) {
      setLearningdropdowns(
        learningdropdowns.map((dropdown) => {
          if (dropdown.index === currentdropdown.index) {
            return {
              ...dropdown,
              ycoor: ycoor,
            };
          } else {
            return {
              ...dropdown,
            };
          }
        })
      );
    }
  }

  return (
    <>
      <div className="LearningDropDownTabManager">
        {learningdropdowns.map((dropdown) => (
          <div key={uuidFromUuidV4()}>
            <LearningDropDownTab
              index={dropdown.index}
              title={dropdown.title}
              UpdateOpen={UpdateOpen}
              ProvideYCoordinates={ProvideYCoordinates}
              icon={dropdown.icon}
            ></LearningDropDownTab>
            {dropdown.open === true ? (
              <>
                {dropdown.index === 0 ? (
                  <>
                    <JavaTab></JavaTab>
                  </>
                ) : (
                  <></>
                )}
                {dropdown.index === 1 ? (
                  <>
                    <PythonTab></PythonTab>
                  </>
                ) : (
                  <></>
                )}
                {dropdown.index === 2 ? (
                  <>
                    <DatabaseProgrammingTab></DatabaseProgrammingTab>
                  </>
                ) : (
                  <></>
                )}
                {dropdown.index === 3 ? (
                  <>
                    <CSharpTab></CSharpTab>
                  </>
                ) : (
                  <></>
                )}
                {dropdown.index === 4 ? (
                  <>
                    <HtmlCssJsTab></HtmlCssJsTab>
                  </>
                ) : (
                  <></>
                )}
                {dropdown.index === 5 ? (
                  <>
                    <ReactJSTab></ReactJSTab>
                  </>
                ) : (
                  <></>
                )}
                {dropdown.index === 6 ? (
                  <>
                    <NodeJSTab></NodeJSTab>
                  </>
                ) : (
                  <></>
                )}
              </>
            ) : (
              <></>
            )}
          </div>
        ))}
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

export default LearningDropDownManager;
