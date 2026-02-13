import "./PersonalProjects.css";

function PersonalProjectsPageContent() {
  return (
    <>
      <div className="ProjectPage-mobile">
        <h1>Personal Projects</h1>
        <br></br>
        <br></br>
        <p
          style={{ marginLeft: "7%", marginRight: "7%", justifySelf: "center" }}
        >
          Outside of work and university I've spent time doing some of my own
          projects as practice. These include Android phone apps, web
          applications and even some game development.
        </p>
        <br></br>
        <br></br>
        <div className="android-mobile">
          <h3 className="mobile">Android Apps</h3>
          <br></br>
          <br></br>
          <div className="h4logo-flex-mobile">
            <h4>Chateract - Chat App</h4>
            <img
              src="/src/assets/uni-chatapp/android-svgrepo-com orange.svg"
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
            <img src="/src/assets/uni-chatapp/chat app sign up.jpg"></img>

            <img src="/src/assets/uni-chatapp/chat app sign up details entered.jpg"></img>

            <img src="/src/assets/uni-chatapp/chat app sign in.jpg"></img>
          </div>
          <br></br>
          <br></br>
          <div className="h4logo-flex-mobile">
            <h4>Note Taking App</h4>
            <img
              src="/src/assets/android-nottakingapp/note taking app icon green.png"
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
            Outside Universty I decided to utilise what I had learned when
            making the Chat app. One of the main things that interested me was
            the display holder built into <span>Android Studio</span> which I
            used to to display messages. I reused this to make a note taking app
            to display notes and note groups. I grouped notes by note group, so
            they can be switched dynamically. Click on an image to see more.
          </p>
          <br></br>
          <div className="androidapp-img-grid">
            <img src="/src/assets/android-nottakingapp/note_taking_app_reminders.jpg"></img>
            <img src="/src/assets/android-nottakingapp/note_taking_app_reminders_add.jpg"></img>
            <img src="/src/assets/android-nottakingapp/note_taking_app_reminders_added.jpg"></img>
          </div>
          <br></br>
          <br></br>
        </div>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <div className="webapp-mobile">
          <h3 className="mobile">Web Applications</h3>
          <br></br>
          <br></br>
          <div className="h4logo-flex-mobile">
            <h4>Java SpringBoot Note Taking App</h4>
            <img
              style={{
                borderRadius: "30px",
                width: "5%",
                border: "none",
                outline: "none",
                background: "white",
                padding: "1%",
              }}
              src="/src/assets/java/java-icon.svg"
            ></img>
            <img
              style={{
                borderRadius: "30px",
                width: "10%",
                border: "none",
                outline: "none",
                background: "white",
                padding: "1%",
              }}
              src="/src/assets/javaspringboot-notetakingapp/springio-ar21.svg"
            ></img>
          </div>
          <p>
            Interested in developing web applications and increasing my Java
            Knowledge, I've studied some Java SpringBoot. I've used my knowledge
            to create this simple fullstack note taking app as practice. Click
            and image to see more.
          </p>
          <div className="Unreal-gifs-flex-mobile">
            <img
              src="/src/assets/javaspringboot-notetakingapp/spring-boot-web-note-taking-app-reminders-add-note3.PNG"
              style={{ width: "50%" }}
            ></img>
            <img
              style={{ width: "50%" }}
              src="/src/assets/javaspringboot-notetakingapp/spring-boot-web-note-taking-app-reminders-add-note4.PNG"
            ></img>
          </div>
          <br></br>
          <br></br>
          <div className="h4logo-flex-mobile">
            <h4>C# ASP.NET Shopping App</h4>
            <img
              style={{
                borderRadius: "30px",
                width: "5%",
                border: "none",
                outline: "none",
                background: "white",
                padding: "1%",
              }}
              src="/src/assets/csharp-shoppingapp/aspnet-svgrepo-com.svg"
            ></img>
          </div>
          <p>
            Noticing there are many frameworks for developing web applications I
            also tried learning the ASP.NET framework. As practice I created
            this simple fullstack shopping app. Click an image to see more.
          </p>
          <div className="Unreal-gifs-flex">
            <img
              style={{ width: "50%" }}
              src="/src/assets/csharp-shoppingapp/shoppingapp_home.png"
            ></img>
            <img
              src="/src/assets/csharp-shoppingapp/shoppingapp_home_category_search.png"
              style={{ width: "50%" }}
            ></img>
          </div>
          <br></br>
          <br></br>
          <div
            className="h4logo-flex-mobile"
            style={{ gap: "10px" }}
          >
            <h4>NodeJS Express / ReactJS Social Media App</h4>
            <div
              className="Unreal-gifs-flex-mobile"
              style={{ width: "10%", gap: "5px" }}
            >
              <img
                style={{
                  borderRadius: "30px",
                  width: "65%",
                  border: "none",
                  outline: "none",
                  background: "white",
                  padding: "1%",
                }}
                src="/src/assets/reactjs/react-svgrepo-com.svg"
              ></img>
              <img
                style={{
                  borderRadius: "30px",
                  width: "65%",
                  border: "none",
                  outline: "none",
                  background: "white",
                  padding: "1%",
                }}
                src="/src/assets/nodejs/nodejs-icon-svgrepo-com.svg"
              ></img>
            </div>
          </div>
          <p>
            I've spent some time improving my <span>HTML</span>,{" "}
            <span>CSS</span> and learning more <span>JavaScript</span> via the{" "}
            <a
              href="https://www.theodinproject.com/"
              style={{ color: "white" }}
            >
              Odin Project
            </a>{" "}
            website. Part of this learning including creating{" "}
            <span>ReactJS</span> frontend apps for websites and{" "}
            <span>NodeJS Express</span> backend apps. For practice I've created
            a social media app called Social Book using <span>ReactJS</span> for
            the website, <span>NodeJS Express</span> for my backend API and a{" "}
            <span>PostgreSQL</span> database.
          </p>
          <div className="Unreal-gifs-flex">
            <img
              style={{ width: "50%" }}
              src="/src/assets/node-react-socialbook/NodeJS_SocialBook31.PNG"
            ></img>
            <img
              src="/src/assets/node-react-socialbook/NodeJS_SocialBook24.PNG"
              style={{ width: "50%" }}
            ></img>
            <br></br>
            <br></br>
          </div>
          <br></br>
          <br></br>
          <br></br>
          <br></br>
          <br></br>
          <div className="h4logo-flex-mobile">
            <h4>PairTree Soil Interpolation Application</h4>
            <div
              className="Unreal-gifs-flex-mobile"
              style={{ width: "40%" }}
            >
              <img
                style={{
                  borderRadius: "30px",
                  width: "5%",
                  border: "none",
                  outline: "none",
                  background: "white",
                  padding: "1%",
                }}
                src="/src/assets/pairtree/vue-svgrepo-com.svg"
              ></img>
              <img
                style={{
                  borderRadius: "30px",
                  width: "5%",
                  border: "none",
                  outline: "none",
                  background: "white",
                  padding: "1%",
                }}
                src="/src/assets/nodejs/nodejs-icon-svgrepo-com.svg"
              ></img>
              <img
                style={{
                  borderRadius: "30px",
                  width: "5%",
                  border: "none",
                  outline: "none",
                  background: "white",
                  padding: "1%",
                }}
                src="/src/assets/postgresql-logo-svgrepo-com.svg"
              ></img>
            </div>
          </div>
          <p>
            As part of a University group project, my group and I developed soil
            data interpolation algroithms in <span>PostgreSQL</span> for{" "}
            <span>PairTree Intelligence</span>. To show our results my group and
            I developed this <span>VueJS</span> frontend app. We used a{" "}
            <span>NodeJS</span> application for our backend for communicating
            with our <span>PostgreSQL</span> database. Click an image to see
            more.
          </p>
          <div className="Unreal-gifs-flex">
            {" "}
            <img
              style={{ width: "50%" }}
              src="/src/assets/pairtree/Soil_Interpolation_Application_Area_Page_HeatMap.PNG"
            ></img>{" "}
            <img
              style={{ width: "50%" }}
              src="/src/assets/pairtree/Soil_Interpolation_Application_Area_Page_HeatMap2.PNG"
            ></img>
          </div>
          <br></br>
          <br></br>
        </div>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <div className="gamedev-mobile">
          <h3 className="mobile">Game Development</h3>
          <br></br>
          <div className="h4logo-flex-mobile">
            <h4>Blender 3D</h4>
            <img
              src="/src/assets/blender/blender_logo.svg"
              style={{
                borderRadius: "10px",
                width: "10%",
                marginLeft: "2%",
                border: "none",
                outline: "none",
                backgroundColor: "white",
              }}
            ></img>
          </div>
          <p>
            In order to make objects and characters for games, I've spent some
            time learning <span>Blender 3D</span>. I've made a few basic objects
            and learnt to map detailed textures to them to make them look more
            realistic. Click on an image to see more.
          </p>
          <br></br>
          <div className="Blender-imgs-flex">
            <img src="/src/assets/blender/crate1.PNG"></img>
            <img src="/src/assets/blender/dragonfruit1.PNG"></img>
            <img src="/src/assets/blender/podium1.PNG"></img>
          </div>
          <br></br>
          <br></br>
          <div className="h4logo-flex-mobile">
            <h4>Unreal Engine</h4>
            <img
              src="/src/assets/unreal/unreal-engine-svgrepo-com white.svg"
              style={{
                borderRadius: "10px",
                width: "5%",
                marginLeft: "2%",
                border: "none",
                outline: "none",
              }}
            ></img>
          </div>
          <p>
            To make the games themselves, I've started learning{" "}
            <span>Unreal Engine</span>. I've been going through a few different
            courses to learn more. I'm currently trying to make my own 3D
            platformer game with the lizard character below, adding more to it
            as I learn. Click on an image to see more.
          </p>
          <br></br>
          <div className="Unreal-gifs-flex">
            <a href="/personal-projects/game-development-unreal">
              <img src="/src/assets/unreal/lizard_character_9.gif"></img>
            </a>
            <a href="/personal-projects/game-development-unreal">
              {" "}
              <img
                src="/src/assets/unreal/lizard_character_8.gif"
                style={{ width: "100%" }}
              ></img>
            </a>
          </div>
          <br></br>
          <br></br>
          <br></br>
        </div>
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
