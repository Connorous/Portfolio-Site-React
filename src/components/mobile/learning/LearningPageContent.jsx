import "./Learning.css";

function LearningPageContent() {
  return (
    <>
      <div className="LearningPageContent-mobile">
        <h1 className="Learning-mobile">My Learning</h1>
        <p style={{ margin: "5%", fontSize: "20px" }}>
          I've studied a lot of different things including Python, MySQL, Java,
          C#, etc. Open this page on your PC for more detailed content.
        </p>
        <div className="LearningPageItems-mobile">
          <div className="LearningTab-mobile">
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <h3>Java Learning</h3>
              <img
                src={"/src/assets/java/java-icon.svg"}
                style={{
                  borderRadius: "10px",
                  width: "50px",
                  border: "none",
                  outline: "none",
                }}
              ></img>{" "}
            </div>
            <p>
              Throughout university I primarily studied Java as my main
              programming language. This included things like object oriented
              programming, file reading and database connections. In later years
              I studied <span>JavaFX</span> for desktop application development
              and android application development with{" "}
              <span>Android Studio.</span>
            </p>
            <p>
              After university I've been further studying <span>JavaFX</span> to
              improve my desktop application development. I’ve also tried
              learning the <span>JavaSpringBoot</span> framework to try and make
              fullstack applications and Restful APIs.
            </p>
          </div>
          <div className="LearningTab-mobile">
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <h3>Python Learning</h3>
              <img
                src={"/src/assets/python-svgrepo-com.svg"}
                style={{
                  borderRadius: "10px",
                  width: "50px",
                  border: "none",
                  outline: "none",
                }}
              ></img>{" "}
            </div>
            <p>
              <span>Python</span> was my first programming language. I started
              studying it in high school. I studied <span>Python</span> some
              more when I started my CS Bachelor, but mostly used{" "}
              <span>Java</span> throughout the rest of my course.
            </p>
            <p>
              I have programmed a Lego EV3 Car with Python, controlled with a
              PS4 controller. It uses 2 large motors and a medium motor for
              steering.
            </p>
          </div>
          <div className="LearningTab-mobile">
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <h3>Database Programming Learning</h3>
              <img
                src={"/src/assets/postgresql-logo-svgrepo-com.svg"}
                style={{
                  borderRadius: "10px",
                  width: "50px",
                  border: "none",
                  outline: "none",
                }}
              ></img>{" "}
            </div>
            <p>
              <span>MySQL</span> was my first database programming language. I
              started studying <span>MySQL</span> in high school and later
              studied it further in university. I additionally I have learned{" "}
              <span>PostgreSQL</span> as part of the project I did at the end of
              my CS Bachelor.
            </p>
            <p>
              After my course, through my own learning I have also tried
              Google’s <span>Firebase</span> database with an android app, and{" "}
              <span>MongoDB</span> with <span>NodeJS</span> applications.
            </p>
          </div>
          <div className="LearningTab-mobile">
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <h3>C# Learning</h3>
              <img
                src={"/src/assets/csharp/csharp.svg"}
                style={{
                  borderRadius: "10px",
                  width: "50px",
                  border: "none",
                  outline: "none",
                }}
              ></img>{" "}
            </div>
            <p>
              After my CS Bachelor, I decided to learn the <span>C#</span>{" "}
              programming language, using youtube,{" "}
              <a href="https://www.w3schools.com/">W3schools</a> and{" "}
              <a href="https://www.c-sharpcorner.com/">C# Corner</a> as my main
              learning resources. After getting a handle on <span>C#</span>, for
              further practice and to help cover most bases, I created{" "}
              <span>C#</span> versions of most of my <span>Java</span>{" "}
              assignments from university. This included object oriented
              programming, using <span>MySQL</span> databases, file reading and
              user interface apps.
            </p>
            <p>
              Here is a <span>C# WPF</span> app I made based on a{" "}
              <span>JavaFX</span> app I made for a university assessment. It
              connects to a <span>MySQL</span> database, adding entries when a
              user calculates their tax. Tax is calculated using different
              thresholds read off a text file. It can also search for entries
              using an entered ID or update an entry. Click on the image to see
              more of my C# learning.
            </p>
            <img
              style={{ width: "50%" }}
              src="/src/assets/csharp/taxapp_Csharp.PNG"
            ></img>
            <p>
              Wanting to learn to make web applications, I also studied the{" "}
              <span>C#</span> <span>ASP.NET</span> framework. I made this
              fullstack shopping app for practice. Click on the image to see
              more.
            </p>
            <img
              style={{ width: "50%" }}
              src="/src/assets/csharp-shoppingapp/shoppingapp_home.png"
            ></img>
          </div>
          <div className="LearningTab-mobile">
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <h3>HTML, CSS and JavaScript Learning</h3>
              <img
                src={"/src/assets/html-css/html5-01-svgrepo-com.svg"}
                style={{
                  borderRadius: "10px",
                  width: "50px",
                  border: "none",
                  outline: "none",
                }}
              ></img>{" "}
            </div>
            <p>
              To study more about <span>HTML</span>, <span>CSS</span> and{" "}
              <span>JavaScript</span> I went through the course on the{" "}
              <a href="https://www.theodinproject.com/">Odin Project</a>{" "}
              website.
            </p>
            <p>
              The course mostly covered skills with css attributes such as flex
              and grid. Resizing things to fit page sizes. Click on an image to
              see more.
            </p>
            <img
              style={{ width: "50%" }}
              src="/src/assets/html-css/foundations_landingpage1.PNG"
            ></img>
            <img
              style={{ width: "50%" }}
              src="/src/assets/html-css/foundations_landingpage5.PNG"
            ></img>
            <p>Here is an example of a simple dashboard I made:</p>
            <img
              style={{ width: "50%" }}
              src="/src/assets/html-css/intermediatehtml_dashboard.PNG"
            ></img>
            <p>
              One of the things I made with Javascript involved a basic
              calcuator:
            </p>
            <img
              style={{ width: "40%" }}
              src="/src/assets/javascript/foundations_calculator2.PNG"
            ></img>
          </div>
          <div className="LearningTab-mobile">
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <h3>ReactJS Learning</h3>
              <img
                src={"/src/assets/reactjs/react-svgrepo-com.svg"}
                style={{
                  borderRadius: "10px",
                  width: "50px",
                  border: "none",
                  outline: "none",
                }}
              ></img>{" "}
            </div>
            <p>
              Having completed my learning with <span>HTML</span>,{" "}
              <span>CSS</span> and <span>JavaScript</span> via the{" "}
              <a href="https://www.theodinproject.com/">Odin Project</a> online
              course, I moved onto the Odin Project's <span>ReactJS</span>{" "}
              section. This involved learning the <span>ReactJS</span> framework
              which is used for creating front end web applications called React
              apps. I've used ReactJS to make this website.
            </p>
            <p>
              One of the first ReactJS apps I made was a CV app for entering a
              person's details, education and work experience. Click on any
              image below to see more.
            </p>
            <img
              style={{ width: "50%" }}
              src="/src/assets/reactjs/ReactJS_CV_1.PNG"
            ></img>
            <p>
              Another app I made through the course was a memory card game using
              data from the Pokemon API.
            </p>
            <img
              style={{ width: "50%" }}
              src="/src/assets/reactjs/ReactJS_MemCard_1.PNG"
            ></img>
            <p>
              Toward the end of the course I made a shopping app, grabbing my
              data from a fake shopping app API.
            </p>
            <img
              style={{ width: "50%" }}
              src="/src/assets/reactjs/ReactJS_Shop_1.PNG"
            ></img>
          </div>
          <div className="LearningTab-mobile">
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <h3>NodeJS Learning</h3>
              <img
                src={"/src/assets/nodejs/nodejs-icon-svgrepo-com.svg"}
                style={{
                  borderRadius: "10px",
                  width: "50px",
                  border: "none",
                  outline: "none",
                }}
              ></img>{" "}
            </div>
            <p>
              Having completed my learning with <span>HTML</span>,{" "}
              <span>CSS</span> and <span>JavaScript</span> via the{" "}
              <a href="https://www.theodinproject.com/">Odin Project</a> online
              course, I moved onto the Odin Project's <span>NodeJS</span>{" "}
              section. This involved learning the <span>NodeJS Express</span>{" "}
              framework which is used for creating backend applications and
              fullstack web applications.
            </p>
            <p>
              One thing I made early on was a fullstack app that managed items.
              Click on an image to see more.
            </p>
            <img
              style={{ width: "50%" }}
              src="/src/assets/nodejs/NodeJS_Inventory_3.PNG"
            ></img>
            <p>
              Later on I made an NodeJS API and two seperate ReactJS apps, with
              different logins for different users. One app allowed users to
              view posts, and the other allowed them to make posts. All the data
              was grabbed from the one NodeJS API.
            </p>
            <img
              style={{ width: "50%" }}
              src="/src/assets/nodejs/NodeJS_BlogApp14.PNG"
            ></img>
            <br></br>
            <br></br>
            <br></br>
            <img
              style={{ width: "50%" }}
              src="/src/assets/nodejs/NodeJS_BlogApp22.PNG"
            ></img>
            <p>
              I also made a file drive app. This was a fullstack NodeJS app, it
              stored files in my database as bytes
            </p>
            <img
              style={{ width: "50%" }}
              src="/src/assets/nodejs/NodeJS_FileDrive_4.PNG"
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
        <br></br>
      </div>
    </>
  );
}

export default LearningPageContent;
