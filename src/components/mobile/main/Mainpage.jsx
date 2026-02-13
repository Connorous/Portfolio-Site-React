import TopNav from "./TopNav";
import Footer from "./Footer";
import HomePageContent from "./HomePageContent";
import AboutMePageContent from "../about-me/AboutMePageContent";
import LearningPageContent from "../learning/LearningPageContent";
import PersonalProjectsPageContent from "../personal-projects/PersonalProjectsPageContent";
import DesktopRedirector from "./DesktopRedirector";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import uuid from "react-uuid";
//import sdfds from "../../../../src/assets/sdfds"
import "../mobile.css";

function uuidFromUuidV4() {
  const newUuid = uuid();
  return newUuid;
}

function MainPage() {
  return (
    <>
      <div className="MainPage">
        <Router>
          <TopNav></TopNav>
          <Routes>
            <Route
              path="/"
              element={<HomePageContent></HomePageContent>}
            ></Route>
            <Route
              path="/about-me"
              element={<AboutMePageContent></AboutMePageContent>}
            ></Route>
            <Route path="/programming-skills"></Route>
            <Route
              path="/learning"
              element={<LearningPageContent />}
            ></Route>
            <Route
              path="/personal-projects"
              element={<PersonalProjectsPageContent />}
            ></Route>
            <Route
              path="/learning/csharp"
              element={<DesktopRedirector />}
            ></Route>
            <Route
              path="/learning/html-css-js"
              element={<DesktopRedirector />}
            ></Route>
            <Route
              path="/learning/reactjs"
              element={<DesktopRedirector />}
            ></Route>
            <Route
              path="/learning/nodejs"
              element={<DesktopRedirector />}
            ></Route>
            <Route
              path="/personal-projects/android-chatapp"
              element={<DesktopRedirector />}
            ></Route>
            <Route
              path="/personal-projects/android-notetaking-app"
              element={<DesktopRedirector />}
            ></Route>
            <Route
              path="/personal-projects/webapp-javaspringboot-nottakingapp"
              element={<DesktopRedirector />}
            ></Route>
            <Route
              path="/personal-projects/webapp-aspnet-shoppingapp"
              element={<DesktopRedirector />}
            ></Route>
            <Route
              path="/personal-projects/webapp-nodereact-socialbookapp"
              element={<DesktopRedirector />}
            ></Route>
            <Route
              path="/personal-projects/webapp-nodereact-socialbookapp"
              element={<DesktopRedirector />}
            ></Route>
            <Route
              path="/personal-projects/webapp-pairtree"
              element={<DesktopRedirector />}
            ></Route>
            <Route
              path="/personal-projects/game-development-blender"
              element={<DesktopRedirector />}
            ></Route>
            <Route
              path="/personal-projects/game-development-unreal"
              element={<DesktopRedirector />}
            ></Route>
          </Routes>
        </Router>
        <Footer></Footer>
      </div>
    </>
  );
}

export default MainPage;
