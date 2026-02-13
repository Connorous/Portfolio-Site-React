function NodeJSFileDriveAppContent() {
  return (
    <div className="PageSection">
      <p>
        Another project I did in the NodeJS Express course involved making a
        file drive similar to google drive which stored folders and files.
      </p>
      <div className="flex-learningimages">
        <img
          style={{ width: "50%" }}
          src="/src/assets/nodejs/NodeJS_FileDrive_1.PNG"
        ></img>
        <img
          style={{ width: "50%" }}
          src="/src/assets/nodejs/NodeJS_FileDrive_2.PNG"
        ></img>
      </div>
      <p>
        Like with the previous two apps, you have to log in to use it. You can
        create folders by clicking the create folder link and entering a folder
        name. The new folder will be listed on the main page. Clicking on a
        folder shows it's contents.
      </p>
      <div className="flex-learningimages">
        <img
          style={{ width: "55%" }}
          src="/src/assets/nodejs/NodeJS_FileDrive_3.PNG"
        ></img>
        <img
          style={{ width: "40%" }}
          src="/src/assets/nodejs/NodeJS_FileDrive_4.PNG"
        ></img>
      </div>
      <br></br>
      <p>
        The pictures folder contains a few images I've uploaded. The file name
        is based on the name of the actual file. Files are stored as bytes in a
        postgreSQL database. I've used a prisma ORM to connect to the database,
        so I can do database migrations. You can download and files you have
        uploaded. To upload a file click the upload button then chose a file.
      </p>
      <div className="flex-learningimages">
        <img
          style={{ width: "45%" }}
          src="/src/assets/nodejs/NodeJS_FileDrive_5.PNG"
        ></img>
        <img
          style={{ width: "45%" }}
          src="/src/assets/nodejs/NodeJS_FileDrive_6.PNG"
        ></img>
      </div>
      <p>
        You can also delete files or the entire folder the files are stored in.
        I've uploaded a copy of the project to my{" "}
        <a href="https://github.com/Connorous/NodeJS_FileDrive_app">GitHub</a>.
      </p>
      <img
        style={{ width: "45%" }}
        src="/src/assets/nodejs/NodeJS_FileDrive_7.PNG"
      ></img>
      <br></br>
    </div>
  );
}

export default NodeJSFileDriveAppContent;
