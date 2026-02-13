function AndroidTab() {
  return (
    <>
      <div
        className="ProjectsDropDown"
        style={{ background: "#8FA840" }}
      >
        <br></br>
        <br></br>
        <br></br>
        <h3>Android Apps</h3>
        <br></br>
        <br></br>
        <div className="h4logo-flex">
          <h4>Chateract - Chat App</h4>
          <img
            src="/assets/uni-chatapp/android-svgrepo-com orange.svg"
            style={{
              borderRadius: "10px",
              width: "10%",
              marginLeft: "2%",
              border: "none",
              outline: "none",
            }}
          ></img>
        </div>
        <p>
          One of the first android projects I made during Universiy for an
          assignment during my first Android Development class. I made a chat
          app which I gave the catchy name "Chateract". It allows people to
          communicate, using a google <span>Firebase</span> to store messages
          and user accounts, and and using database listeners to automatically
          update chats. Click on an image to see more.
        </p>
        <br></br>
        <div className="androidapp-img-grid">
          <a href="/personal-projects/android-chatapp">
            <img src="/assets/uni-chatapp/chat app sign up.jpg"></img>
          </a>
          <a href="/personal-projects/android-chatapp">
            <img src="/assets/uni-chatapp/chat app sign up details entered.jpg"></img>
          </a>
          <a href="/personal-projects/android-chatapp">
            <img src="/assets/uni-chatapp/chat app sign in.jpg"></img>
          </a>
        </div>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <div className="h4logo-flex">
          <h4>Note Taking App</h4>
          <img
            src="/assets/android-nottakingapp/note taking app icon green.png"
            style={{
              borderRadius: "10px",
              width: "10%",
              marginLeft: "2%",
              border: "none",
              outline: "none",
            }}
          ></img>
        </div>
        <p>
          Outside Universty I decided to utilise what I had learned when making
          the Chat app. One of the main things that interested me was the
          display holder built into <span>Android Studio</span> which I used to{" "}
          to display messages. I reused this to make a note taking app to
          display notes and note groups. I grouped notes by note group, so they
          can be switched dynamically. Click on an image to see more.
        </p>
        <br></br>
        <div className="androidapp-img-grid">
          <a href="/personal-projects/android-notetaking-app">
            <img src="/assets/assets/android-nottakingapp/note_taking_app_reminders.jpg"></img>
          </a>
          <a href="/personal-projects/android-notetaking-app">
            <img src="/assets/assets/android-nottakingapp/note_taking_app_reminders_add.jpg"></img>
          </a>
          <a href="/personal-projects/android-notetaking-app">
            <img src="/assets/assets/android-nottakingapp/note_taking_app_reminders_added.jpg"></img>
          </a>
        </div>
        <br></br>
        <br></br>
        <br></br>
      </div>
    </>
  );
}

export default AndroidTab;
