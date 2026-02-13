import { useState } from "react";
import UserDetails from "./UserDetails";
import EducationDetails from "./EducationDetails";
import ExperienceDetails from "./ExperienceDetails";
import "./Styles/main.css";

function CVCreationPage() {
  var [userInfo, setUserInfo] = useState({
    FirstName: "",
    LastName: "",
    Email: "",
    PhoneNumber: "",
  });

  var [education, setEducation] = useState([]);
  var [workExperience, setWorkExperience] = useState([]);

  function updateUserInfo(updatedUserInfo) {
    setUserInfo(updatedUserInfo);
  }

  function updateEducation(updatedEducation) {
    setEducation(updatedEducation);
  }

  function updateWorkExperience(updatedWorkExperience) {
    setWorkExperience(updatedWorkExperience);
  }

  function submit() {
    console.log("Your submitted info ", userInfo);
    console.log("Your submitted education ", education);
    console.log("Your submitted work experience ", workExperience);
  }

  return (
    <div className="cvapp">
      <br></br>
      <br></br>
      <br></br>
      <UserDetails
        UserInfo={userInfo}
        setParentUserInfo={updateUserInfo}
      />
      <br></br>
      <br></br>
      <br></br>
      <EducationDetails
        Education={education}
        setParentEducation={updateEducation}
      ></EducationDetails>
      <br></br>
      <br></br>
      <br></br>
      <ExperienceDetails
        WorkExperience={workExperience}
        setParentWorkExperience={updateWorkExperience}
      ></ExperienceDetails>
      <br></br>
      <br></br>
      <br></br>
      <button
        className="cvapp"
        onClick={submit}
      >
        Submit
      </button>
      <br></br>
      <br></br>
    </div>
  );
}

export default CVCreationPage;
