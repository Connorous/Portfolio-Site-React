import { useEffect } from "react";
import { useRef } from "react";

function LearningDropDownTab({
  index,
  title,
  UpdateOpen,
  ProvideYCoordinates,
  icon,
}) {
  var ref = useRef();
  var ycoor;
  useEffect(() => {
    if (ref.current) {
      //console.log(title + " " + ref.current.getBoundingClientRect().y);
      ycoor = ref.current.getBoundingClientRect().y;
      ProvideYCoordinates(index, ycoor);
    }
  }, []);

  function toggleShow() {
    UpdateOpen(index);
  }

  return (
    <>
      <div
        className="LearningDropDownTab"
        ref={ref}
        onClick={toggleShow}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <h3>{title}</h3>
          <img
            src={icon}
            style={{
              borderRadius: "10px",
              width: "5%",
              border: "none",
              outline: "none",
            }}
          ></img>{" "}
        </div>
      </div>
    </>
  );
}

export default LearningDropDownTab;
