import ImprovedHtmlCssJsContent from "./Improved-HTML-CSS-Content";
import FurtherJsContent from "./Further-JS-Content";
import "../Learning.css";
import { useState, useRef, useEffect } from "react";

function HtmlCSSJSLearningPageContent() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  var ref1 = useRef();
  var ref2 = useRef();

  var [dropdowns, setDropdowns] = useState([
    { index: 0, open: false, ycoor: null },
    { index: 1, open: false, ycoor: null },
  ]);

  useEffect(() => {
    if (dropdowns[0].ycoor == null || dropdowns[1].ycoor == null) {
      var position1 = null;
      var position2 = null;
      if (ref1.current && dropdowns[0].ycoor == null) {
        position1 = ref1.current.getBoundingClientRect().y;
      }
      if (ref2.current && dropdowns[1].ycoor == null) {
        position2 = ref2.current.getBoundingClientRect().y;
      }
      setDropdowns([
        { index: 0, open: false, ycoor: position1 },
        { index: 1, open: false, ycoor: position2 },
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
      window.scrollTo(0, currentdropdown.ycoor - 60);
    }
  }

  return (
    <>
      <div className="SpecificLearningPageContent">
        <h1>
          HTML, CSS <br></br> and Javascript Learning
        </h1>
        <img
          src="/src/assets/html-css/html5-01-svgrepo-com.svg"
          style={{
            borderRadius: "10px",
            width: "15%",
            border: "none",
            outline: "none",
          }}
        ></img>
        <p>
          To further my learning with <span>HTML</span>, <span>CSS</span> and{" "}
          <span>JavaScript</span>, I decided to try some of the content from the{" "}
          <a href="https://www.theodinproject.com/">Odin Project</a> online
          course. The Odin project is a free online course that teaches
          programming languages and frameworks used in web development such as{" "}
          <span>HTML</span>, <span>CSS</span>, <span>Javascript</span>,{" "}
          <span>NodeJS</span>, <span>ReactJS</span> and{" "}
          <span>Ruby on Rails</span>.
        </p>

        <p>
          In the foundations section of the course there is a task to create a
          basic, very generic but clean looking landing page. Below are some
          images of mine:
        </p>
        <img
          style={{ width: "45%" }}
          src="/src/assets/html-css/foundations_landingpage1.PNG"
        ></img>
        <br></br>
        <br></br>
        <div className="flex-learningimages">
          <img
            style={{ width: "45%" }}
            src="/src/assets/html-css/foundations_landingpage2.PNG"
          ></img>
          <img
            style={{ width: "45%" }}
            src="/src/assets/html-css/foundations_landingpage3.PNG"
          ></img>
        </div>
        <p>
          There was another task in the foundations section to create a rock
          paper scissors game with javascript. Here are some images of mine
          below:
        </p>
        <img
          style={{ width: "40%" }}
          src="/src/assets/javascript/foundations_rockpaperscissors3.PNG"
        ></img>
        <br></br>
        <br></br>
        <p>
          Note that the computer wins in the image below, as the score does not
          update until the ok button is clicked.
        </p>
        <div className="flex-learningimages">
          <img
            style={{ width: "50%" }}
            src="/src/assets/javascript/foundations_rockpaperscissors.PNG"
          ></img>
          <img
            style={{ width: "50%" }}
            src="/src/assets/javascript/foundations_rockpaperscissors2.PNG"
          ></img>
        </div>
        <br></br>
        <br></br>
        <p>
          Another task in the foundations section was to create a basic
          caculator using javascript. Here are some images below of mine:
        </p>
        <div className="flex-learningimages">
          <img
            style={{ width: "40%" }}
            src="/src/assets/javascript/foundations_calculator.PNG"
          ></img>
          <img
            style={{ width: "37%" }}
            src="/src/assets/javascript/foundations_calculator2.PNG"
          ></img>
        </div>
        <br></br>
        <br></br>
        <p>
          The calculator can add, subtract, multiply or divide and work with
          floating point numbers. The equals key gives the result, the DEL key
          deletes one character, and the CLEAR key clears the whole display. The
          first number, operator and second number are kept track of in stored
          strings that updated with each change. The number strings are
          converted into numbers and the character of the operator is used to
          determine the type of operation.
        </p>
        <br></br>
        <p>
          Additionally in Javascript I have also done some unit testing with
          Jest.
        </p>
        <br></br>
        <p>
          Click on the tab below to see more about how I've further improved my{" "}
          <span>HTML</span> and <span>CSS</span> skills through the course.
        </p>
        <h3
          className="PageDropDownTitle"
          ref={ref1}
          onClick={() => {
            OpenDropDown(0);
          }}
        >
          My Improvements with HTML and CSS
        </h3>
        {dropdowns[0].open === true ? (
          <>
            <ImprovedHtmlCssJsContent></ImprovedHtmlCssJsContent>
          </>
        ) : (
          <></>
        )}

        <br></br>
        <br></br>
        <p>
          Click on the tab below to see some the additional learning I did with{" "}
          <span>JavaScript</span> through the course.
        </p>
        <h3
          className="PageDropDownTitle"
          ref={ref2}
          onClick={() => {
            OpenDropDown(1);
          }}
        >
          Further JavaScript Learning
        </h3>
        {dropdowns[1].open === true ? (
          <>
            <FurtherJsContent></FurtherJsContent>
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

export default HtmlCSSJSLearningPageContent;
