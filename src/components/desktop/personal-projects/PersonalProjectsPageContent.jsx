import AndroidTab from "./android/AndroidTab";
import WebAppTab from "./web-app/WebAppTab";
import GameDevelopmentTab from "./game-development/GameDevelopmentTab";
import "./PersonalProjects.css";
import { useState, useRef, useEffect } from "react";

function PersonalProjectsPageContent() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  var ref1 = useRef();
  var ref2 = useRef();
  var ref3 = useRef();

  var [dropdowns, setDropdowns] = useState([
    { index: 0, open: false, ycoor: null },
    { index: 1, open: false, ycoor: null },
    { index: 2, open: false, ycoor: null },
  ]);

  useEffect(() => {
    if (dropdowns[0].ycoor == null || dropdowns[1].ycoor == null) {
      var position1 = null;
      var position2 = null;
      var position3 = null;
      if (ref1.current && dropdowns[0].ycoor == null) {
        position1 = ref1.current.getBoundingClientRect().y;
      }
      if (ref2.current && dropdowns[1].ycoor == null) {
        position2 = ref2.current.getBoundingClientRect().y;
      }
      if (ref3.current && dropdowns[2].ycoor == null) {
        position3 = ref3.current.getBoundingClientRect().y;
      }
      setDropdowns([
        { index: 0, open: true, ycoor: position1 },
        { index: 1, open: false, ycoor: position2 },
        { index: 2, open: false, ycoor: position3 },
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
      window.scrollTo(0, currentdropdown.ycoor - 10);
    }
  }

  return (
    <>
      <div className="ProjectPage">
        <h1>Personal Projects</h1>
        <br></br>
        <br></br>
        <p>
          Outside of work and university I've spent time doing some of my own
          projects as practice. These include Android phone apps, web
          applications and even some game development.
        </p>
        <br></br>
        <br></br>
        <p>
          I've used <span>Android Studio</span> with <span>Java</span> to make a
          Chat app and a Note Taking app. Click here to show or hide:
        </p>
        <button
          className="android-show"
          ref={ref1}
          onClick={() => {
            OpenDropDown(0);
          }}
        >
          Android Apps
        </button>
        <br></br>

        {dropdowns[0].open === true ? (
          <>
            <AndroidTab></AndroidTab>
          </>
        ) : (
          <></>
        )}
        <br></br>
        <br></br>
        <p>
          I've explored a few different technnologies when learning to make web
          applications. A few I've tried include <span>JavaSpringBoot</span>,{" "}
          <span>C# ASP.NET</span> and <span>NodeJS Express</span>. Click here to
          show or hide:
        </p>
        <button
          className="webapp-show"
          ref={ref2}
          onClick={() => {
            OpenDropDown(1);
          }}
        >
          Web Applications
        </button>
        <br></br>
        {dropdowns[1].open === true ? (
          <>
            <WebAppTab></WebAppTab>
          </>
        ) : (
          <></>
        )}
        <br></br>
        <br></br>
        <p>
          Wanting to create games I've spent time learning how to create 3D
          models and charactesr in <span>Blender 3D</span>, and learning to
          program games with <span>Unreal Engine</span>.
        </p>
        <button
          className="gamedev-show"
          ref={ref3}
          onClick={() => {
            OpenDropDown(2);
          }}
        >
          Game Development
        </button>
        <br></br>
        <br></br>
        {dropdowns[2].open === true ? (
          <>
            <GameDevelopmentTab></GameDevelopmentTab>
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

export default PersonalProjectsPageContent;
