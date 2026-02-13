import HomeItem from "./Home-Item";
import "./Home.css";

function HomePageContent() {
  return (
    <div className="HomePageContent">
      <div
        className="HomeSection1"
        style={{ backgroundImage: `/render.png` }}
      >
        <h1 className="Home">My Portfolio Site</h1>
        <h3 className="Home">Connor O'Sullivan</h3>
      </div>
      <br></br>
      <br></br>
      <p style={{ margin: "2%", fontSize: "30px" }}>
        My name is Connor O'Sullivan. I have a Bachelor of Computer Science, and
        I'm interested in making GUI applications and Web applications. I also
        aspire to be a game developer. Feel Free to explore my site to learn
        more about me. Click on some the tabs below to see some of personal
        projects and other work I've done.
      </p>
      <br></br>
      <br></br>
      <div className="HomeSection2">
        <div className="home-item-grid">
          <HomeItem
            title="C# Shopping App"
            imageurl="/src/assets/csharp-shoppingapp/shoppingapp_add_cartitems.png"
            description="Fullstack shopping app made with C# ASP.NET"
          ></HomeItem>
          <HomeItem
            title="Android Chat App"
            imageurl="/src/assets/uni-chatapp/chat app sign in.jpg"
            url="/personal-projects/android-chatapp"
          ></HomeItem>
          <HomeItem
            title="Blender 3D"
            imageurl="/src/assets/blender/mushroomblue1.PNG"
            url="/personal-projects/game-development-blender"
          ></HomeItem>
          <HomeItem
            title="PairTree Industry Sponsored Project"
            imageurl="/src/assets/pairtree/Soil_Interpolation_Application_Area_Page_HeatMap.PNG"
            description="Using data from soil sensors to interpolate unknown values."
            url="/personal-projects/webapp-pairtree"
          ></HomeItem>
          <HomeItem
            title="Node/React Social Media App"
            imageurl="/src/assets/node-react-socialbook/NodeJS_SocialBook33.PNG"
            description="Social Media App made with a ReactJS Frontend NodeJS Backend, and a PostgreSQL Database."
            url="/personal-projects/webapp-aspnet-shoppingapp"
          ></HomeItem>
          <HomeItem
            title="Unreal Engine"
            imageurl="/src/assets/unreal/lizard_character_9.gif"
            description="See some of my progress with Unreal Engine and the games I'm looking to create."
            url="/personal-projects/game-development-unreal"
          ></HomeItem>
        </div>
      </div>
    </div>
  );
}

export default HomePageContent;
