import TopBar from "./TopBar";
import SideBar from "./SideBar";
import HomePageContent from "./HomePageContent";
import AboutMePageContent from "../about-me/AboutMePageContent";
import ProgrammingSkillsPageContent from "../programming-skills/ProgrammingPageContent";
import LearningPageContent from "../learning/LearningPageContent";
import CSharpLearningPageContent from "../learning/csharplearning/CSharp-LearningPageContent";
import HtmlCSSJSLearningPageContent from "../learning/html-css-learning/HTML-CSS-LearningPageContent";
import ReactJSLearningPageContent from "../learning/reactjs-learning/ReactJS-LearningPageContent";
import NodeJSLearningPageContent from "../learning/nodejs-learning/NodeJS-LearningPageContent";
import PersonalProjectsPageContent from "../personal-projects/PersonalProjectsPageContent";
import AndoridChatAppPageContent from "../personal-projects/android/uni-chatapp/UniChatAppPageContent";
import NoteTakingAppPageContent from "../personal-projects/android/notetaking-app/NoteTakingAppPageContent";
import JavaSpringBootProjectContent from "../personal-projects/web-app/javaspringboot-notetakingapp/JavaSpringBoot-ProjectContent";
import ASPNETShoppingAppProjectContent from "../personal-projects/web-app/aspnet-shoppingapp/ASPNET-ShoppingApp-ProjectContent";
import NodeJSReactJSSocialBookAppProjectContent from "../personal-projects/web-app/NodeJS-ReactJS-SocialBookApp/NodeJS-ReactJS-SocialBookApp-ProjectContent";
import PairTreeSoilAppPageContent from "../personal-projects/web-app/pairtree-soilapp/PairTreeSoilAppPageContent";
import UnrealEnginePageContent from "../personal-projects/game-development/unreal/UnrealEnginePageContent";
import BlenderPageContent from "../personal-projects/game-development/blender/BlenderPageContent";
import Footer from "./Footer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import uuid from "react-uuid";
//import sdfds from "../../../../src/assets/sdfds"
import "../desktop.css";

function uuidFromUuidV4() {
  const newUuid = uuid();
  return newUuid;
}

function MainPage() {
  return (
    <>
      <div className="MainPage">
        <TopBar></TopBar>
        <Router>
          <div className="Page">
            <SideBar></SideBar>
            <Routes>
              <Route
                path="/"
                element={<HomePageContent />}
              ></Route>
              <Route
                path="/about-me"
                element={<AboutMePageContent />}
              ></Route>
              <Route
                path="/programming-skills"
                element={<ProgrammingSkillsPageContent />}
              ></Route>
              <Route
                path="/learning"
                element={
                  <LearningPageContent uuidFromUuidV4={uuidFromUuidV4} />
                }
              ></Route>
              <Route
                path="/learning/csharp"
                element={<CSharpLearningPageContent />}
              ></Route>
              <Route
                path="/learning/html-css-js"
                element={<HtmlCSSJSLearningPageContent />}
              ></Route>
              <Route
                path="/learning/reactjs"
                element={
                  <ReactJSLearningPageContent></ReactJSLearningPageContent>
                }
              ></Route>
              <Route
                path="/learning/nodejs"
                element={<NodeJSLearningPageContent />}
              ></Route>
              <Route
                path="/personal-projects"
                element={<PersonalProjectsPageContent />}
              ></Route>
              <Route
                path="/personal-projects/android-chatapp"
                element={<AndoridChatAppPageContent />}
              ></Route>
              <Route
                path="/personal-projects/android-notetaking-app"
                element={<NoteTakingAppPageContent />}
              ></Route>
              <Route
                path="/personal-projects/webapp-javaspringboot-nottakingapp"
                element={<JavaSpringBootProjectContent />}
              ></Route>
              <Route
                path="/personal-projects/webapp-aspnet-shoppingapp"
                element={<ASPNETShoppingAppProjectContent />}
              ></Route>
              <Route
                path="/personal-projects/webapp-nodereact-socialbookapp"
                element={<NodeJSReactJSSocialBookAppProjectContent />}
              ></Route>
              <Route
                path="/personal-projects/webapp-pairtree"
                element={<PairTreeSoilAppPageContent />}
              ></Route>
              <Route
                path="/personal-projects/game-development-unreal"
                element={<UnrealEnginePageContent />}
              ></Route>
              <Route
                path="/personal-projects/game-development-blender"
                element={<BlenderPageContent />}
              ></Route>
            </Routes>
          </div>
        </Router>
        <Footer></Footer>
      </div>
    </>
  );
}

export default MainPage;
