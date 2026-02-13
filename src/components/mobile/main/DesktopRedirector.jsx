import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function DesktopRedirector() {
  var curRoute;
  const navigate = useNavigate();

  try {
    curRoute = useLocation().pathname;
  } catch {
    curRoute = null;
  }

  const [currentRoute] = useState(curRoute);

  useEffect(() => {
    if (currentRoute.includes("personal-projects/")) {
      navigate("/personal-projects");
    } else if (currentRoute.includes("learning/")) {
      navigate("/learning");
    }
  }, []);

  return (
    <>
      <p>Bad page, you're not allowed to view this on mobile.</p>
    </>
  );
}

export default DesktopRedirector;
