import { useNavigate } from "react-router-dom";

function JavaTab() {
  var navigate = useNavigate();
  function gotoChatAppPage() {
    navigate("/personal-projects/android-chatapp");
  }

  function gotoNoteTakingAppPage() {
    navigate("/personal-projects/android-notetaking-app");
  }

  function gotoSpringBootAppPage() {
    navigate("/personal-projects/webapp-javaspringboot-nottakingapp");
  }
  return (
    <div className="LearningDropDown">
      <br></br>
      <br></br>
      <br></br>
      <p>
        Throughout university I primarily studied Java as my main programming
        language. This included things like object oriented programming, file
        reading and database connections. In later years I studied{" "}
        <span>JavaFX</span> for desktop application development and android
        application development with <span>Android Studio.</span>
      </p>
      <p>
        After university I've been further studying <span>JavaFX</span> to
        improve my desktop application development. I’ve also tried learning the{" "}
        <span>JavaSpringBoot</span> framework to try and make fullstack
        applications and Restful APIs.
      </p>
      <p>
        Here is a <span>JavaFX</span> app I made for a university assessment. It
        connects to a <span>MySQL</span> database, adding entries when a user
        calculates their tax. Tax is calculated using different thresholds read
        of a text file. It can also search for entries using an entered ID or
        update an entry.
      </p>
      <img
        style={{ width: "50%" }}
        src="/src/assets/java/taxapp_java.PNG"
      ></img>
      <p>
        This is an android chat app I made for a university assessment. Click
        the images for more info.
      </p>
      <div className="flex-tallimgs">
        <img
          style={{ cursor: "pointer" }}
          src="/src/assets/uni-chatapp/chat app sign in.jpg"
          onClick={() => gotoChatAppPage()}
        ></img>
        <img
          style={{ cursor: "pointer" }}
          src="/src/assets/uni-chatapp/chat app home screen contacts.jpg"
          onClick={() => gotoChatAppPage()}
        ></img>
        <img
          style={{ cursor: "pointer" }}
          src="/src/assets/uni-chatapp/chat app messages.jpg"
          onClick={() => gotoChatAppPage()}
        ></img>
      </div>
      <p>
        I made this note taking android app after university, the UI was
        inspired by my work with the chat app. Click on an image to see more.
      </p>
      <div className="flex-tallimgs">
        <img
          style={{ cursor: "pointer" }}
          src="/src/assets/android-nottakingapp/note_taking_app_reminders.jpg"
          onClick={() => gotoNoteTakingAppPage()}
        ></img>
        <img
          style={{ cursor: "pointer" }}
          src="/src/assets/android-nottakingapp/note_taking_app_reminders_add.jpg"
          onClick={() => gotoNoteTakingAppPage()}
        ></img>
        <img
          style={{ cursor: "pointer" }}
          src="/src/assets/android-nottakingapp/note_taking_app_reminders_added.jpg"
          onClick={() => gotoNoteTakingAppPage()}
        ></img>
      </div>
      <p>
        Below is an example of a fullstack <span>Java Spring Boot</span> Note
        Taking App I made for practice. Click the image to see more about it.
      </p>
      <img
        style={{ cursor: "pointer" }}
        src="/src/assets/javaspringboot-notetakingapp/spring-boot-web-note-taking-app-reminders-add-note4.PNG"
        onClick={() => gotoSpringBootAppPage()}
      ></img>
    </div>
  );
}

export default JavaTab;
