function NodeJSClubMessageBoardAppContent() {
  return (
    <div className="PageSection">
      <p>
        The next <span>NodeJS Express</span> project in the course challenged me
        to make a club message board app where people could see posts made by
        users. Users who are not logged in and are not members cannot make posts
        or see who made the posts listed.
      </p>
      <div className="flex-learningimages">
        <img
          style={{ width: "50%" }}
          src="/src/assets/nodejs/NodeJS_Club_1.PNG"
        ></img>
        <img
          style={{ width: "50%" }}
          src="/src/assets/nodejs/NodeJS_Club_2.PNG"
        ></img>
      </div>
      <p>
        Logged in users who are members can see who wrote the posts listed, make
        their own posts and delete their own posts. Users can only delete their
        own posts, other users cannot delete them by mistake. For example if a
        user tried to use a delete url which matched a post that didn't belong
        to them, they would not be able to delete it.
      </p>
      <div className="flex-learningimages">
        <img
          style={{ width: "45%" }}
          src="/src/assets/nodejs/NodeJS_Club_3.PNG"
        ></img>
        <img
          style={{ width: "45%" }}
          src="/src/assets/nodejs/NodeJS_Club_4.PNG"
        ></img>
      </div>
      <br></br>
      <p>
        Admin users can delete any posts. They can also see a list of users and
        update the privileges of a user. By default new users are not members,
        so an admin must update them to be a member. Admins can delete users and
        create new ones.
      </p>
      <br></br>
      <div className="flex-learningimages">
        <img
          style={{ width: "45%" }}
          src="/src/assets/nodejs/NodeJS_Club_5.PNG"
        ></img>
        <img
          style={{ width: "45%" }}
          src="/src/assets/nodejs/NodeJS_Club_6.PNG"
        ></img>
      </div>
      <br></br>
      <div className="flex-learningimages">
        <img
          style={{ width: "45%" }}
          src="/src/assets/nodejs/NodeJS_Club_7.PNG"
        ></img>
        <img
          style={{ width: "45%" }}
          src="/src/assets/nodejs/NodeJS_Club_8.PNG"
        ></img>
      </div>
      <br></br>
      <img
        style={{ width: "45%" }}
        src="/src/assets/nodejs/NodeJS_Club_9.PNG"
      ></img>
      <br></br>
      <p>
        As of recently the developers of the Odin Project page changed some of
        the content. The NodeJS course now teaches how to make Express apps that
        use a PostgreSQL database and EJS views instead of Jade. Because of this
        I have made a version of this club message board app which uses a
        postgreSQL database and EJS views. I uploaded a copy of both projects to
        my{" "}
        <a href="https://github.com/Connorous/NodeJS_ClubMessage_app">GitHub</a>
        .
      </p>
      <br></br>
    </div>
  );
}

export default NodeJSClubMessageBoardAppContent;
