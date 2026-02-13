import { useState, useRef, useEffect } from "react";
import CVCreationPage from "./cv-app/CVCreationPage";
import MemoryCardGame from "./memory-card-game/MemoryCardGame";
import "../Learning.css";

function ReactJSLearningPageContent() {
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
  console.log(dropdowns);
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
      window.scrollTo(0, currentdropdown.ycoor - 50);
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
          <h1>ReactJS Learning</h1>
          <img
            src="/src/assets/reactjs/react-svgrepo-com.svg"
            style={{
              borderRadius: "10px",
              width: "10%",
              border: "none",
              outline: "none",
            }}
          ></img>
        </div>

        <p>
          Having completed my learning with <span>HTML</span>, <span>CSS</span>{" "}
          and <span>JavaScript</span> via the{" "}
          <a href="https://www.theodinproject.com/">Odin Project</a> online
          course, I moved onto the Odin Project's ReactJS section. This involved
          learning the ReactJS framework which is used for creating front end
          web apps called React apps.
        </p>
        <br></br>
        <p>
          One of the first projects in this course was to create a ReactJS CV
          app for entering personal, work experience and education info, similar
          to when you apply for a job online. Here's some images of what I came
          up with:
        </p>
        <div className="flex-learningimages">
          <img
            style={{ width: "45%" }}
            src="/src/assets/reactjs/ReactJS_CV_1.PNG"
          ></img>
          <img
            style={{ width: "45%" }}
            src="/src/assets/reactjs/ReactJS_CV_2.PNG"
          ></img>
        </div>
        <p>
          Users can enter their personal details in the first section. When the
          user clicks save the form disappears and info entered is listed
          underneath each heading. The user's info can be changed by clicking
          the edit button and resaved afterward.
        </p>
        <div className="flex-learningimages">
          <img
            style={{ width: "45%" }}
            src="/src/assets/reactjs/ReactJS_CV_1.PNG"
          ></img>
          <img
            style={{ width: "45%" }}
            src="/src/assets/reactjs/ReactJS_CV_2.PNG"
          ></img>
        </div>
        <p>
          The next section is for entering the user's education. The user can
          leave this blank. By clicking the + button fields will appear for
          entering education info. The user can use the + to add multiple
          educations, as many as they like. Like with the personal details
          section, pressing save will save the entered info, and edit can be
          used to edit it. additionally, the delete button can be used to remove
          an education entry.
        </p>
        <div className="flex-learningimages">
          <img
            style={{ width: "45%" }}
            src="/src/assets/reactjs/ReactJS_CV_5.PNG"
          ></img>
          <img
            style={{ width: "45%" }}
            src="/src/assets/reactjs/ReactJS_CV_6.PNG"
          ></img>
        </div>
        <p>
          The last section is for entering the user's work experience info. This
          is very similar to the education section. Users can add as many work
          experience entries as they like, or none at all. They can save, edit
          and delete them. Since this was a practice activity, submitting the
          info does nothing other than printing the info entered in the console.
        </p>
        <p>
          I've uploaded a copy of this CV app to my{" "}
          <a href="https://github.com/Connorous/ReactJS_CV_app">GitHub</a>.
        </p>
        <p>Click on the tab below to try it out.</p>
        <h3
          className="PageDropDownTitle"
          ref={ref1}
          onClick={() => {
            OpenDropDown(0);
          }}
        >
          ReactJS CV App
        </h3>
        {dropdowns[0].open === true ? (
          <>
            <div className="PageSection">
              <CVCreationPage></CVCreationPage>
            </div>
          </>
        ) : (
          <></>
        )}

        <br></br>
        <p>
          Another project in the <span>ReactJS</span> course was to create a
          memory card game where the user had to select cards and try not to
          select the same card twice.
        </p>
        <p>
          I used the <a href="https://pokeapi.co/">Pokemon API</a> to select
          pokemon and listed their info on cards. The cards are coloured based
          on pokemon type. When a user clicks on the cards they are randomly
          rearranged to confuse them. The user's score is tracked for each card
          they click on, but is set to zero if they click the same card twice.
          The high score keeps track of the user's highest score so far.
        </p>
        <div className="flex-learningimages">
          <img
            style={{ width: "45%" }}
            src="/src/assets/reactjs/ReactJS_MemCard_1.PNG"
          ></img>
          <img
            style={{ width: "45%" }}
            src="/src/assets/reactjs/ReactJS_MemCard_2.PNG"
          ></img>
        </div>
        <p>
          I've uploaded a copy of this memory card game app to my{" "}
          <a href="https://github.com/Connorous/ReactJS_MemCard_app">GitHub</a>.
        </p>
        <p>Click on the tab below to try it out.</p>
        <h3
          className="PageDropDownTitle"
          ref={ref2}
          onClick={() => {
            OpenDropDown(1);
          }}
        >
          ReactJS Pokemon Memory Card Game App
        </h3>
        {dropdowns[1].open === true ? (
          <>
            <div className="PageSection">
              <MemoryCardGame></MemoryCardGame>
            </div>
          </>
        ) : (
          <></>
        )}
        <br></br>
        <p>
          The last project in the <span>ReactJS</span> course challenged me to
          make a fake or mock shopping app. I called my app "Fake Shopping App".
          The items in the app come from the{" "}
          <a href="https://fakestoreapi.com/">Fake Shop API</a>. The first page
          shows some featured items. Clicking the shop link takes you to a page
          with lots of shop items.
        </p>
        <div className="flex-learningimages">
          <img
            style={{ width: "45%" }}
            src="/src/assets/reactjs/ReactJS_Shop_1.PNG"
          ></img>
          <img
            style={{ width: "45%" }}
            src="/src/assets/reactjs/ReactJS_Shop_2.PNG"
          ></img>
        </div>
        <p>
          You can click on any item to view it. You can also click the add to
          cart button at any time to add an item to the cart. Cart items are
          remembered as long as the browser is kept open, so the cart will not
          be lost on page refresh or close. On the cart page + and - buttons can
          be used to adjust item count.
        </p>
        <div className="flex-learningimages">
          <img
            style={{ width: "45%" }}
            src="/src/assets/reactjs/ReactJS_Shop_3.PNG"
          ></img>
          <img
            style={{ width: "45%" }}
            src="/src/assets/reactjs/ReactJS_Shop_4.PNG"
          ></img>
        </div>
        <p>
          If item count becomes zero it is removed from the cart. The total cost
          will automatically change based on the quantity of each item.
        </p>
        <div className="flex-learningimages">
          <img
            style={{ width: "45%" }}
            src="/src/assets/reactjs/ReactJS_Shop_5.PNG"
          ></img>
          <img
            style={{ width: "45%" }}
            src="/src/assets/reactjs/ReactJS_Shop_6.PNG"
          ></img>
        </div>
        <p>
          Since this is a mock practice app, pressing pay now just empties the
          cart and prints the cart info in the console. I've uploaded a copy of
          this shop app to my{" "}
          <a href="https://github.com/Connorous/ReactJS_Shop_app">GitHub</a>.
        </p>
        <img
          style={{ width: "45%" }}
          src="/src/assets/reactjs/ReactJS_Shop_7.PNG"
        ></img>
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

export default ReactJSLearningPageContent;
