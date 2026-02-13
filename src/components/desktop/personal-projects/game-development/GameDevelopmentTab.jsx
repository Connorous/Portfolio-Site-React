function GameDevelopmentTab() {
  return (
    <>
      <div
        className="ProjectsDropDown"
        style={{ background: "#D47A00" }}
      >
        <br></br>
        <br></br>
        <br></br>
        <div></div>
        <h3>Game Development</h3>
        <br></br>
        <div className="h4logo-flex">
          <h4>Blender 3D</h4>
          <img
            src="assets/blender/blender_logo.svg"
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
          <a href="/personal-projects/game-development-blender">
            <img src="assets/blender/crate1.PNG"></img>
          </a>
          <a href="/personal-projects/game-development-blender">
            <img src="assets/blender/dragonfruit1.PNG"></img>
          </a>
          <a href="/personal-projects/game-development-blender">
            <img src="assets/blender/podium1.PNG"></img>
          </a>
        </div>
        <br></br>
        <br></br>
        <div className="h4logo-flex">
          <h4>Unreal Engine</h4>
          <img
            src="assets/unreal/unreal-engine-svgrepo-com white.svg"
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
          platformer game with the lizard character below, adding more to it as
          I learn. Click on an image to see more.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <a href="/personal-projects/game-development-unreal">
            <img src="assets/unreal/lizard_character_9.gif"></img>
          </a>
          <a href="/personal-projects/game-development-unreal">
            {" "}
            <img
              src="assets/unreal/lizard_character_8.gif"
              style={{ width: "100%" }}
            ></img>
          </a>
        </div>
        <br></br>
        <br></br>
        <br></br>
      </div>
    </>
  );
}

export default GameDevelopmentTab;
