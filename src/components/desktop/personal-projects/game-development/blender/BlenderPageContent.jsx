import { useEffect } from "react";
import "../../PersonalProjects.css";

function BlenderPageContent() {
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
          <h1 className="smaller">Blender 3D</h1>
          <img
            src="/public/assets/blender/blender_logo.svg"
            style={{
              backgroundColor: "white",
              borderRadius: "10px",
              width: "10%",
              marginLeft: "2%",
            }}
          ></img>
        </div>

        <p>
          On the side as a hobby I've been learning to use{" "}
          <a href="https://www.blender.org/">Blender 3D</a> modelling software
          to make objects and characters for my games.
        </p>
        <br></br>
        <div className="Blender-imgs-flex">
          <img public="/src/assets/blender/crate1.PNG"></img>
          <img public="/src/assets/blender/dragonfruit1.PNG"></img>
          <img public="/src/assets/blender/podium1.PNG"></img>
        </div>
        <br></br>
        <p>
          Above there is a dragon fruit I'm using as a pickup and a crate to
          store pickups. I've used a free cc (creative commons) wood texture on
          the crate to make it look better. The stone object is a podium that I
          plan to use a level end podium. It uses a free cc stone texture. These
          are all low poly versions, so they can be used in games.
        </p>
        <br></br>
        <p>
          I've also made this much more detailed lizard character that I'd like
          to use for a my main game character:
        </p>
        <br></br>
        <div
          className="Blender-imgs-flex"
          style={{ gap: "20px" }}
        >
          <img
            style={{ alignSelf: "centre", height: "100%", width: "40%" }}
            src="/public/assets/blender/lizardcharacter1.PNG"
          ></img>
          <img
            style={{ alignSelf: "centre", height: "100%", width: "40%" }}
            src="/public/assets/blender/lizardcharacter2.PNG"
          ></img>
        </div>
        <br></br>
        <p>
          This an updated version of the character, as the one I used in my
          Unreal Engine section. It looks much better. This is the low poly
          version too, so I can use it in my game. I animated it with{" "}
          <a href="https://www.mixamo.com/">Adobe Mixamo</a>.
        </p>
        <br></br>
        <br></br>
        <h1 className="smaller">Mushrooms</h1>
        <p>
          I found mushrooms really interesting, so I experimented with making
          some mushrooms in Blender:
        </p>
        <br></br>
        <div className="Blender-imgs-flex">
          <img src="/public/assets/blender/mushroomtail1.PNG"></img>
          <img src="/public/assets/blender/mushroomgreen1.png"></img>
          <img src="/public/assets/blender/mushroomblue1.PNG"></img>
        </div>
        <br></br>
        <p>
          I made quite a few different ones based on inspirations from fantasy
          art.
        </p>
        <br></br>
        <div className="Blender-imgs-flex">
          <img src="/public/assets/blender/mushroomyellow1.PNG"></img>
          <img src="/public/assets/blender/mushroomblack1.PNG"></img>
          <img src="/public/assets/blender/mushroomtail2.PNG"></img>
        </div>
        <br></br>
        <div className="Blender-imgs-flex">
          <img src="/public/assets/blender/mushroomyellow2.PNG"></img>
          <img src="/public/assets/blender/mushroompink1.PNG"></img>
          <img src="/public/assets/blender/mushroomblue2.PNG"></img>
        </div>
        <br></br>
        <div className="Blender-imgs-flex">
          <img src="/public/assets/blender/mushroompurple1.PNG"></img>
          <img src="/public/assets/blender/mushroompink2.PNG"></img>
          <img src="/public/assets/blender/mushroompurple2.PNG"></img>
        </div>
        <br></br>
        <br></br>
        <h1 className="smaller">Stone Objects</h1>
        <p>
          I like the look of stone structures and objects, so I've tried making
          some in Blender 3D using some free cc textures.
        </p>
        <p>
          I wanted to make a 3D platformer game, so I've made some moving
          platforms. A square one and a round one. I've used free cc stone
          textures on these to make them look more like real stone. I've also
          experimented with carving cracks and marks into them to make them look
          like old stone. These are all low poly versions, so they can be used
          in games.
        </p>
        <br></br>
        <div className="Blender-imgs-flex">
          <img
            style={{ width: "35%" }}
            src="/public/assets/blender/platformtwo1.PNG"
          ></img>
          <img
            style={{ width: "35%" }}
            src="/public/assets/blender/platformtwo2.PNG"
          ></img>
        </div>
        <br></br>
        <div className="Blender-imgs-flex">
          <img
            style={{ width: "35%" }}
            src="/public/assets/blender/platformone1.PNG"
          ></img>
          <img
            style={{ width: "35%" }}
            src="/public/assets/blender/platformone2.PNG"
          ></img>
        </div>
        <br></br>
        <p>
          I've made a few other objects such as a rollcage boulder, roller,
          moving wall blocks and jumping stone.
          <br></br>
          I've also spent some time improving some of the objects from my Unreal
          Engine game with free cc textures. You can see the difference by
          looking at the GIFs on my Unreal Engine page. These are also all low
          poly, I've already replaced the old modles in my game with these new
          ones.
        </p>
      </div>
    </>
  );
}

export default BlenderPageContent;
