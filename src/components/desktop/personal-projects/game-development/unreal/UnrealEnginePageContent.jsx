import { useEffect } from "react";

function UnrealEnginePageContent() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className="ProjectPage">
        <div
          style={{
            display: "flex",
            alignContent: "center",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <h1 className="smaller">Unreal Engine</h1>
          <img
            src="/public/assets/unreal/unreal-engine-svgrepo-com.svg"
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
          On the side as a hobby I've learnt some{" "}
          <a href="https://www.unrealengine.com/en-US">Unreal Engine</a> and C++
          via YouTube tutorials and a short Udemy course.
        </p>
        <p>
          As part of a Udemy tutorial (with provided assets) I made this simple
          tank game. I also used Blender 3D modelling software to create my own
          turrets for the game which I programmed to have different damage and
          fire rates.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/public/assets/unreal/tank_game1.gif"></img>
          <img src="/public/assets/unreal/tank_game2.gif"></img>
        </div>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <p>
          I made and animated this character in Blender 3D modelling software
          for a game involing a character which has quick, agile movement:
        </p>
        <div className="Unreal-gifs-flex">
          <img src="/public/assets/unreal/movement_character_1.gif"></img>
          <img src="/public/assets/unreal/movement_character_2.gif"></img>
        </div>
        <p>
          As I'm just learning in my free time, my animation skills aren't great
          yet.
        </p>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <p>
          I've also made this red lizard character which I animated with{" "}
          <a href="https://www.mixamo.com/">Adobe Mixamo</a>. I've also created
          crates, dragon fruits and other entities. Much like a lot of older
          games like Mario or Crash Bandicoot, this game involves collecting
          fruits and bouncing off the top of enemies or crates.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/public/assets/unreal/lizard_character_1.gif"></img>
          <img src="/public/assets/unreal/lizard_character_2.gif"></img>
        </div>
        <br></br>
        <p>
          I've made further progress over time adding obstacles like rolling
          stones and platforms. Some platforms fall down if you stand on them
          for too long.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/public/assets/unreal/lizard_character_3.gif"></img>
          <img src="/public/assets/unreal/lizard_character_4.gif"></img>
        </div>
        <br></br>
        <p>
          I've made floating platforms that follow any set path quite well. I've
          also made stone blocks that move in and out, they're still a work in
          progress, as they push the player too far forward before you can get
          past them.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/public/assets/unreal/lizard_character_5.gif"></img>
          <img src="/public/assets/unreal/lizard_character_6.gif"></img>
        </div>
        <br></br>
        <p>
          I worked out how to save the game so that the player's score and lives
          can move between levels. I also created a bouncy rock.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/public/assets/unreal/lizard_character_7.gif"></img>
          <img src="/public/assets/unreal/lizard_character_8.gif"></img>
        </div>
        <br></br>
        <p>
          I created this cage sphere which stays in place until the player
          passes through a collision box. After colliding with the box it will
          start moving along a set path. I'm also working on making bottomless
          pit obstacles.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/public/assets/unreal/lizard_character_9.gif"></img>
          <img src="/public/assets/unreal/lizard_character_10.gif"></img>
        </div>
        <br></br>
      </div>
    </>
  );
}

export default UnrealEnginePageContent;
