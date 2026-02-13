import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function TopBar() {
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

  return (
    <>
      <div className="TopNav-mobile">
        {currentRoute === "/" ? (
          <>
            <Link
              className="NavButton-Selected-mobile"
              to="/"
              onClick={() => getRoute()}
            >
              Home
            </Link>
          </>
        ) : (
          <>
            <Link
              className="NavButton-mobile"
              to="/"
              onClick={() => getRoute()}
            >
              Home
            </Link>
          </>
        )}
        {currentRoute === "/about-me" ? (
          <>
            <Link
              className="NavButton-Selected-mobile"
              to="/about-me"
              onClick={() => getRoute()}
            >
              About Me
            </Link>
          </>
        ) : (
          <>
            <Link
              className="NavButton-mobile"
              to="/about-me"
              onClick={() => getRoute()}
            >
              About Me
            </Link>
          </>
        )}
        {currentRoute === "/programming-skills" ? (
          <>
            <Link
              className="NavButton-Selected-mobile"
              to="/programming-skills"
              onClick={() => getRoute()}
            >
              Programming Skills
            </Link>
          </>
        ) : (
          <>
            <Link
              className="NavButton-mobile"
              to="/programming-skills"
              onClick={() => getRoute()}
            >
              Programming Skills
            </Link>
          </>
        )}
        {currentRoute === "/learning" ? (
          <>
            <Link
              className="NavButton-Selected-mobile"
              to="/learning"
              onClick={() => getRoute()}
            >
              Learning
            </Link>
          </>
        ) : (
          <>
            <Link
              className="NavButton-mobile"
              to="/learning"
              onClick={() => getRoute()}
            >
              Learning
            </Link>
          </>
        )}
        {currentRoute === "/personal-projects" ? (
          <>
            <Link
              className="NavButton-Selected-mobile"
              to="/personal-projects"
              onClick={() => getRoute()}
            >
              Personal Projects
            </Link>
          </>
        ) : (
          <>
            <Link
              className="NavButton-mobile"
              to="/personal-projects"
              onClick={() => getRoute()}
            >
              Personal Projects
            </Link>
          </>
        )}
      </div>
    </>
  );
}

export default TopBar;
