import { useNavigate } from "react-router-dom";

function CSharpTab() {
  var navigate = useNavigate();
  function goToPage() {
    navigate("/learning/csharp");
  }
  function goToPage2() {
    navigate("/personal-projects/webapp-aspnet-shoppingapp");
  }

  return (
    <div className="LearningDropDown">
      <br></br>
      <br></br>
      <br></br>
      <p>
        After my CS Bachelor, I decided to learn the <span>C#</span> programming
        language, using youtube,{" "}
        <a href="https://www.w3schools.com/">W3schools</a> and{" "}
        <a href="https://www.c-sharpcorner.com/">C# Corner</a> as my main
        learning resources. After getting a handle on <span>C#</span>, for
        further practice and to help cover most bases, I created <span>C#</span>{" "}
        versions of most of my <span>Java</span> assignments from university.
        This included object oriented programming, using <span>MySQL</span>{" "}
        databases, file reading and user interface apps.
      </p>
      <p>
        Here is a <span>C# WPF</span> app I made based on a <span>JavaFX</span>{" "}
        app I made for a university assessment. It connects to a{" "}
        <span>MySQL</span> database, adding entries when a user calculates their
        tax. Tax is calculated using different thresholds read off a text file.
        It can also search for entries using an entered ID or update an entry.
        Click on the image to see more of my C# learning.
      </p>
      <img
        style={{ width: "50%", cursor: "pointer" }}
        src="/src/assets/csharp/taxapp_Csharp.PNG"
        onClick={() => goToPage()}
      ></img>
      <p>
        Wanting to learn to make web applications, I also studied the{" "}
        <span>C#</span> <span>ASP.NET</span> framework. I made this fullstack
        shopping app for practice. Click on the image to see more.
      </p>
      <img
        style={{ cursor: "pointer" }}
        src="/src/assets/csharp-shoppingapp/shoppingapp_home.png"
        onClick={() => goToPage2()}
      ></img>
    </div>
  );
}

export default CSharpTab;
