import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

function SideBar() {
  var curRoute;

  try {
    curRoute = useLocation().pathname;
  } catch {
    curRoute = null;
  }

  const [currentRoute] = useState(curRoute);

  function getRoute() {
    setRoute(useLocation().pathname);
  }

  const [scrollY, setScrollY] = useState(0);

  function handleScroll() {
    setScrollY(window.scrollY);
  }

  window.addEventListener("scroll", handleScroll);

  return (
    <>
      <div className="SideBar">
        {currentRoute === "/" ? (
          <>
            <Link
              className="NavButton-Selected"
              to="/"
              onClick={() => getRoute()}
              style={{ transform: `translate(-0%, ${scrollY}px)` }}
            >
              Home
            </Link>
          </>
        ) : (
          <>
            <Link
              className="NavButton"
              to="/"
              onClick={() => getRoute()}
              style={{ transform: `translate(-0%, ${scrollY}px)` }}
            >
              Home
            </Link>
          </>
        )}

        {currentRoute === "/about-me" ? (
          <>
            <Link
              className="NavButton-Selected"
              to="/about-me"
              onClick={() => getRoute()}
              style={{ transform: `translate(-0%, ${scrollY}px)` }}
            >
              About Me
            </Link>
          </>
        ) : (
          <>
            <Link
              className="NavButton"
              to="/about-me"
              onClick={() => getRoute()}
              style={{ transform: `translate(-0%, ${scrollY}px)` }}
            >
              About Me
            </Link>
          </>
        )}

        {currentRoute === "/programming-skills" ? (
          <>
            <Link
              className="NavButton-Selected"
              to="/programming-skills"
              onClick={() => getRoute()}
              style={{ transform: `translate(-0%, ${scrollY}px)` }}
            >
              Programming Skills
            </Link>
          </>
        ) : (
          <>
            <Link
              className="NavButton"
              to="/programming-skills"
              onClick={() => getRoute()}
              style={{ transform: `translate(-0%, ${scrollY}px)` }}
            >
              Programming Skills
            </Link>
          </>
        )}

        {currentRoute === "/learning" ||
        currentRoute === "/learning/csharp" ||
        currentRoute === "/learning/html-css-js" ||
        currentRoute === "/learning/reactjs" ||
        currentRoute === "/learning/nodejs" ? (
          <>
            <Link
              className="NavButton-Selected"
              to="/learning"
              onClick={() => getRoute()}
              style={{ transform: `translate(-0%, ${scrollY}px)` }}
            >
              Learning
            </Link>
          </>
        ) : (
          <>
            <Link
              className="NavButton"
              to="/learning"
              onClick={() => getRoute()}
              style={{ transform: `translate(-0%, ${scrollY}px)` }}
            >
              Learning
            </Link>
          </>
        )}

        {currentRoute === "/personal-projects" ||
        currentRoute === "/personal-projects/android-chatapp" ||
        currentRoute === "/personal-projects/android-notetaking-app" ||
        currentRoute ===
          "/personal-projects/webapp-javaspringboot-nottakingapp" ||
        currentRoute === "/personal-projects/webapp-aspnet-shoppingapp" ||
        currentRoute === "/personal-projects/webapp-pairtree" ||
        currentRoute === "/personal-projects/game-development-blender" ||
        currentRoute === "/personal-projects/game-development-unreal" ? (
          <>
            <Link
              className="NavButton-Selected"
              to="/personal-projects"
              onClick={() => getRoute()}
              style={{ transform: `translate(-0%, ${scrollY}px)` }}
            >
              Personal Projects
            </Link>
          </>
        ) : (
          <>
            <Link
              className="NavButton"
              to="/personal-projects"
              onClick={() => getRoute()}
              style={{ transform: `translate(-0%, ${scrollY}px)` }}
            >
              Personal Projects
            </Link>
          </>
        )}
      </div>
    </>
  );
}

export default SideBar;
