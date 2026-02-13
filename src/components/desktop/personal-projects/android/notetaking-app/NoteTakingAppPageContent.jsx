import { useEffect } from "react";
import "../../PersonalProjects.css";

function NoteTakingAppPageContent() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="ProjectPage">
      <h1 className="smaller">Note Taking App Project</h1>
      <p>
        As a side project after finishing my Computer Science Bachelor I made
        this simple note taking app. It allows you to create note groups for
        different sets of notes, so that you can keep multiple lists of
        different notes. Each note has the date and time of when it was created
        written below, so that you don't forget how long ago you wrote the note.
        I've uploaded a copy of the project to my{" "}
        <a href="https://github.com/Connorous/Note-Taking-Android-App">
          GitHub
        </a>
        .
      </p>
      <br></br>
      <div className="androidapp-img-grid">
        <img src="/public/assets/android-nottakingapp/note_taking_app_reminders.jpg"></img>
        <img src="/public/assets/android-nottakingapp/note_taking_app_reminders_add.jpg"></img>
        <img src="/public/assets/android-nottakingapp/note_taking_app_reminders_added.jpg"></img>
        <img src="/public/assets/android-nottakingapp/note_taking_app_math.jpg"></img>
      </div>
      <br></br>
      <p>
        As long as a note group is selected, typing the field at the bottom and
        pressing the + add button on the right will add the note to the group's
        list of notes. Notes groups are listed on the left, clicking on one them
        selects all of the notes associated with the group.
      </p>
      <br></br>
      <div className="androidapp-img-grid">
        <img src="/public/assets/android-nottakingapp/note_taking_app_shopping_list.jpg"></img>
        <img src="/public/assets/android-nottakingapp/note_taking_app_add_plansForFriday.jpg"></img>
        <img src="/public/assets/android-nottakingapp/notes_taking_app_plansForFriday.jpg"></img>
      </div>
      <br></br>
      <p>
        To add a new note group click the long + add button on the left and
        enter a name for the notes group into the field in the popup window.
      </p>
      <br></br>
      <div className="androidapp-img-grid">
        <img src="/public/assets/android-nottakingapp/note_taking_app_science.jpg"></img>
        <img src="/public/assets/android-nottakingapp/note_taking_app_science_edited.jpg"></img>
        <img src="/public/assets/android-nottakingapp/note_taking_app_science_minimised.jpg"></img>
      </div>
      <br></br>
      <p>
        If you forgot to write something on a particular note or wish to edit
        it, click on the note to type text into it. To better read notes click
        the closing arrow to minimise the list of notes groups. Click the
        opening arrow to expend the list of notes back out.
      </p>
      <br></br>
      <div className="androidapp-img-grid">
        <img src="/public/assets/android-nottakingapp/note_taking_app_deleteNote.jpg"></img>
        <img src="/public/assets/android-nottakingapp/note_taking_app_noteDeleted.jpg"></img>
        <img src="/public/assets/android-nottakingapp/note_taking_app_deleteGroup.jpg"></img>
        <img src="/public/assets/android-nottakingapp/note_taking_app_groupDeleted.jpg"></img>
      </div>
      <br></br>
      <p>
        The delete buttons next to the notes and note groups listed are used to
        delete them. Clicking on a delete button next to a note will show a
        prompt asking whether you wish to delete it.
      </p>
      <p>
        To store the notes and note groups I used a hashmap to store arraylists
        of notes, using string note group names as keys for the hashmap.
      </p>
      <p>
        If you're interesting in trying the app, I've put a download link to the{" "}
        <a href="https://notetakingappbucket.s3.ap-southeast-2.amazonaws.com/note+taking+app.apk">
          Note Taking App
        </a>{" "}
        here. It is in an .apk format, so it can be installed onto your android
        phone or emulator.
      </p>
    </div>
  );
}

export default NoteTakingAppPageContent;
