import { useEffect } from "react";

function JavaSpringBootProjectContent() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <div className="ProjectPage">
        <h1 className="smaller">Java SpringBoot Note Taking App</h1>
        <div
          style={{
            display: "flex",
            alignContent: "center",
            justifyContent: "start",
            alignItems: "center",
          }}
        >
          <img
            style={{
              borderRadius: "10px",
              width: "5%",
              border: "none",
              outline: "none",
            }}
            src="/src/assets/java/java-icon.svg"
          ></img>
          <img
            style={{
              borderRadius: "10px",
              width: "15%",
              border: "none",
              outline: "none",
            }}
            src="/src/assets/javaspringboot-notetakingapp/springio-ar21.svg"
          ></img>
        </div>
        <p>
          To further my knowledge I've been learning{" "}
          <span>Java Spring Boot</span> and{" "}
          <span>Java Persistance API (JPA)</span>
        </p>
        <p>
          Using <span>Thymleaf</span> with <span>HTML</span> to run{" "}
          <span>Java SpringBoot</span> Controller methods via url links, I've
          created a note taking web application with{" "}
          <span>Java SpringBoot</span> that runs on a local PC. It looks similar
          to the android note taking app I created, but unlike the android app,
          it uses an embedded <span>H2</span> database to store data instead of
          a hashmap of arraylists. The tables are also auto created using my own
          Note and NoteSet object classes that are converted into tables via
          JPA. I've uploaded a copy of the project to my{" "}
          <a href="https://github.com/Connorous/JavaSpringBoot-Prac-Note_Taking_app">
            GitHub
          </a>
          .
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/javaspringboot-notetakingapp/spring-boot-web-note-taking-app.PNG"></img>
          <img src="/src/assets/javaspringboot-notetakingapp/spring-boot-web-note-taking-app-enter-reminders.PNG"></img>
        </div>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/javaspringboot-notetakingapp/spring-boot-web-note-taking-app.PNG"></img>
          <img src="/src/assets/javaspringboot-notetakingapp/spring-boot-web-note-taking-app-enter-reminders.PNG"></img>
        </div>
        <br></br>
        <p>
          A field on the left lets you type in a name for a note group and
          clicking "Add NoteSet" adds it to the list of Note groups. Typing in
          the text area underneath the prompt that says "write some text" and
          then clicking "Add Note" adds the note to the page.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/javaspringboot-notetakingapp/spring-boot-web-note-taking-app-reminders-add-note2.PNG"></img>
          <img src="/src/assets/javaspringboot-notetakingapp/spring-boot-web-note-taking-app-reminders-add-note3.PNG"></img>
        </div>
        <br></br>
        <p>
          Notes are assigned a date and time for when they are created and are
          listed in order of newest note, so that the last note you were working
          on is always at the top.
        </p>
        <br></br>
        <p>
          This can be better scene below where I've created some more notes.
          Underneath each not is a "Save" button. Pressing this button saves any
          text in a note's text area. Unlike with my android app it does not
          save as you type, you must click the save button before swapping to
          another note group. The "Delete" button next to each not is used to
          delete it. The note groups or sets listed on the right also have
          delete buttons which can be used to delete them and any related notes.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/javaspringboot-notetakingapp/spring-boot-web-note-taking-app-reminders-add-note4.PNG"></img>
          <img src="/src/assets/javaspringboot-notetakingapp/spring-boot-web-note-taking-app-different-page.PNG"></img>
        </div>
        <br></br>
      </div>
    </>
  );
}

export default JavaSpringBootProjectContent;
