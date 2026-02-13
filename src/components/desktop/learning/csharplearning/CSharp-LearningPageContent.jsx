import { useEffect } from "react";
import "../Learning.css";

function CSharpLearningPageContent() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className="SpecificLearningPageContent">
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignContent: "center",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <img
            src="/src/assets/csharp/csharp.svg"
            style={{
              borderRadius: "10px",
              width: "15%",
              border: "none",
              outline: "none",
            }}
          ></img>{" "}
          <h1>Learning</h1>
        </div>

        <p>
          During my course I mostly studied <span>Java</span>, but given it is
          used quite widely, I also decided to learn the <span>C#</span>{" "}
          programming language. I mainly learnt from YouTube tutorials as well
          as other sites such as{" "}
          <a href="https://www.w3schools.com/">W3schools</a> and{" "}
          <a href="https://www.c-sharpcorner.com/">C# Corner</a>
        </p>
        <p>
          After getting a handle on <span>C#</span>, for further practice and to
          help cover most bases, I created <span>C#</span> versions of most of
          my <span>Java</span> assignments from university. These assignments
          involved things like object oriented programming, using{" "}
          <span>MySQL</span> databases, file reading and user interface apps.
        </p>
        <p>
          One of my <span>JavaFX</span> user interface assignments involved
          making a tax calculating app that stored entries of each set of tax
          info entered in a <span>MySQL</span> database. I made a C# version of
          this with Microsoft's C# WPF user interface app framework. Below the
          image on the left is the original I made in <span>JavaFX</span> and
          the one of the right is the <span>C# WPF</span> version.
        </p>
        <div className="flex-learningimages">
          <img src="/src/assets/java/taxapp_java.PNG"></img>
          <img src="/src/assets/csharp/taxapp_Csharp.PNG"></img>
        </div>
        <p>
          The Calculate button uses the financial year and tax income entered to
          calculate the tax to be applied. If an entry with the id entered does
          not exist, a new entry is added with the id, year, income and tax
          entered. The Search button uses the id entered to find an entry in the
          MySQL database with a matching id and sets the values of the fields to
          match the entry.
          <br></br>
          The Update button updates an entry in the database with the id entered
          with the year, income and tax entered. The Delete button deletes an
          entry in the database with the id entered.
        </p>
        <p>
          The tax app uses the following text file to determine the tax applied
          based on the income and years since the financial year entered by
          reading the different income limits and tax applied for different
          incomes.
        </p>
        <img
          style={{ width: "70%" }}
          src="/src/assets/csharp/taxapp_notefile.PNG"
        ></img>
        <p>
          Wanting to make web apps, I went on to learn the <span>ASP.NET</span>
          framework. Once I felt I had a good understanding I made an API for a
          note taking app which connects to a <span>PostgreSQL</span> database.
          In the image below is the <span>Swagger API UI</span> that comes with
          the <span>ASP.NET</span> project. It serves as user interface to try
          any of the API methods I've created for my note taking app.
        </p>
        <img
          style={{ width: "60%" }}
          src="/src/assets/csharp/noteAPISwagger.PNG"
        ></img>
        <p>
          To actually display and edit notes I created a <span>Vue.JS</span>{" "}
          frontend app that connects to my <span>API</span> via{" "}
          <span>HTTPS</span>. I've copy and pasted the CSS from my Java
          Springboot note taking app, so it looks the same (apart from the{" "}
          <span>Vue.JS</span> router links).
        </p>
        <img
          style={{ width: "60%" }}
          src="/src/assets/csharp/NoteVueApp.PNG"
        ></img>
        <p>
          I've also tried making a <span>WPF</span> user interface note taking
          app in <span>C#</span> that connects to my <span>PostgreSQL</span>{" "}
          database using a regular database connector rather than the{" "}
          <span>ASP.NET</span> framework's built in database connection, as I
          wanted to practice both methods.
        </p>
        <img
          style={{ width: "60%" }}
          src="/src/assets/csharp/noteGUIapp.PNG"
        ></img>
        <br></br>
      </div>
    </>
  );
}

export default CSharpLearningPageContent;
