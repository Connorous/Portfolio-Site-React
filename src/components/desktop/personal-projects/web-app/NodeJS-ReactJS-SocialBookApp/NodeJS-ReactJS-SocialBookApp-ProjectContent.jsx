import { useEffect } from "react";

function NodeJSReactJSSocialBookAppProjectContent() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <div className="ProjectPage">
        <h1 className="smaller">NodeJS / ReacTJS Social Media App</h1>
        <div
          style={{
            display: "flex",
            alignContent: "center",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <img
            style={{
              borderRadius: "30px",
              width: "7%",
              border: "none",
              outline: "none",
            }}
            src="/src/assets/reactjs/react-svgrepo-com.svg"
          ></img>
          <img
            style={{
              borderRadius: "30px",
              width: "7%",
              border: "none",
              outline: "none",
            }}
            src="/src/assets/nodejs/nodejs-icon-svgrepo-com.svg"
          ></img>
        </div>

        <p>
          For the second last project of the <span>Odin Project</span> Fullstack
          JavaScript course, I was tasked to make a messaging app using a NodeJS
          Express backend and any kind of frontend I wished. Since I've done
          this with a Java Android App previously, I decided to instead go a bit
          futher and create a social networking app. Ironically I read later
          that the last project in the Fullstack JavaScript section was to make
          a social networking app, so I've done two in one project. I've
          uploaded the project to{" "}
          <a href="https://github.com/Connorous/NodeJS_ReactJS_SocialApp">
            GitHub
          </a>{" "}
          if you'd like to see my code. I've separated it into two folders, a
          Frontend folder and an API folder for the backend.
        </p>
        <p>Here is the database design I came up with.</p>
        <img
          style={{ width: "80%", alignSelf: "center" }}
          src="/src/assets/node-react-socialbook/NodeJS_SocialBook_database.PNG"
        ></img>
        <p>
          The tables include Users, Posts, Comments, Messages, Relationships and
          Likes for any Posts, Comments and Messages. Users login with their
          email, but use a username as their display name. Passwords are
          encrypted with bycrypt. A relationship is created when a user sends
          another user a friend request. The relationship table tracks whether a
          friend request is pending or accepted via a true/false boolean. It is
          also recorded in the relationship table whether one of the users is
          blocked via a true/false. The posts table records both the
          create/owner of the post and the owner of the page it belongs to, so
          that users can post on each other's pages. Comments are linked to a
          Post via their postId as well as the user who wrote the comment via
          their userId. Messages record a senderId and receiverId to help
          identify which messages a user sent to another user and which messages
          were sent to them. All likes simply record the Id of the user and the
          id of the post, comment or message. This links them to the post,
          comment or message they are associated with and makes it possible to
          identify the user who posted the like.
        </p>
        <br></br>
        <p>
          I made the social networking app frontend a ReactJS frontend app.
          Users can login or register from the main page. The login/register
          pages can easily be swapped between by pressing the "Login" or
          "Register" buttons.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook1.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook2.PNG"></img>
        </div>
        <br></br>
        <p>
          As an example I'll make a user called PC gamer. Once registered I have
          to go back to the login section to login.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook3.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook4.PNG"></img>
        </div>
        <br></br>
        <p>
          Once logged in you're presented with a main profile page where you can
          create posts or write something on your profile. There is also a top
          navigation menu where you can select "Conversations" to see messages,
          "Contacts" to see your friends list, and "Logout" to logout of the
          app. Your username is also displayed at the top left.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook5.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook6.PNG"></img>
        </div>
        <br></br>
        <p>
          You can click the "Write Something" button to add some details to your
          profile. A text area will appear for you to write in. Press "Save
          Changes" to save your profile info or "Discard Changes" to not save it
          or discard any changes you have made. You can edit your profile by
          clicking the "Edit Profile" button.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook7.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook8.PNG"></img>
        </div>
        <br></br>
        <p>
          Scrolling down and clicking on the "New Post" button will bring up two
          text areas for you to provide a title and the content of your post.
          Pressing the "Post" button saves the post. Pressing the "X" button
          discards the post.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook9.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook10.PNG"></img>
        </div>
        <br></br>
        <p>
          Once posted it should appear on your profile page. You may edit the
          post by pressing the "Edit" button. This will make the text areas
          reappear so that you can change what you've written in the post. Once
          again "Save Changes" saves the post and "Discard Changes" discards
          anything you changed.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook11.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook12.PNG"></img>
        </div>
        <br></br>
        <p>
          Once posted it should appear on your profile page. You may edit the
          post by pressing the "Edit" button. This will make the text areas
          reappear so that you can change what you've written in the post. Once
          again "Save Changes" saves the post and "Discard Changes" discards
          anything you changed.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook11.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook12.PNG"></img>
        </div>
        <br></br>
        <p>
          The "Write A Comment" button allows you to comment on a post. Clicking
          it brings up a text area for you to write a comment. Click "Post
          Comment" to post it.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook13.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook14.PNG"></img>
        </div>
        <br></br>
        <p>
          The comment will appear beneath the post. There is a "Hide Comments"
          button showing the number of comments. Clicking it hides any comments.
          Like with posts you can edit a comment by clicking the "Edit" button.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook15.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook16.PNG"></img>
        </div>
        <br></br>
        <p>
          You can use the "Like" button to like a post, comment or message. The
          "Like" button turns deep blue after you click to indicate that you
          have liked something. If a post, comment or message has been liked
          there will be a "Show Likes" button which you can use to see who liked
          it.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook17.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook18.PNG"></img>
        </div>
        <br></br>
        <p>
          A list of people who have liked the post, comment or message will be
          displayed underneath if you press "Show Likes". If you press "Hide
          Likes" the likes will be hidden. Pressing the "Delete" button on a
          post, comment or message will delete it. If I press "Delete" on the
          comment you can see if is removed from the post and there are no
          comments to show.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook19.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook20.PNG"></img>
        </div>
        <br></br>
        <p>
          Going back to the top navigation menu if I click "Contacts" the
          content beneath changes to display a friends list, friend request
          list, sent friend requests list, and a blocked contacts list.
          Currently my user has no friends, but I can enter a username in the
          search bar at the bottom to search for friends. The search bar only
          works when three letters are entered. The results show three users
          starting with "Con".
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook21.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook22.PNG"></img>
        </div>
        <br></br>
        <p>
          Next to each user in the search list is a "Send Friend Request"
          button. Clicking the one next to "Connorous" adds them to my sent
          friend requests list. To accept to friend request, I have to login as
          Connorous. You can see the PC Gamer friend request in Connorous's
          request list.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook23.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook24.PNG"></img>
        </div>
        <br></br>
        <p>
          If I accept it, PC Gamer is added to my friends list. If I don't
          accept it, it is deleted. My friends list also contains "Unfriend"
          buttons to unfriend a user, deleting Connorous's relationship with
          them, and there is also a "Block" button to block a user but not
          delete the relationship. This prevents them from sending another
          friend request as a relationship already exists between Connorous and
          the other user. Clicking on the "Conversations" button in the nav menu
          displays a list of buttona for each of Connorous's friends and a
          message saying that a contact needs to be selected.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook25.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook26.PNG"></img>
        </div>
        <br></br>
        <p>
          Clicking the "ZeldaLord67" buttons brings up a message list and input
          below to send a message to Zelda Lord. Switching to PC Gamer is a easy
          as clicking the "PC_Gamer104" button. I can send a message to PC Gamer
          by writing in the message input and clicking "Send". Clicking the "X"
          button discards my message. You can also like messages with the "Like"
          button.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook27.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook28.PNG"></img>
        </div>
        <br></br>
        <p>
          Once sent the message will come up in dark turquoise. Logging back
          into PC Gamer's account shows the message from Connorous is white with
          black writing. Messages sent by you are dark turquoise and messages
          received are white. I can send a message back to Connorous to show
          this.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook29.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook30.PNG"></img>
        </div>
        <br></br>
        <p>
          The sent message has a dark background vs the white background message
          sent by Connorous. If I check PC Gamer's contacts you can also see
          that Connorous is on their friends list now.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook31.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook32.PNG"></img>
        </div>
        <br></br>
        <p>
          Logging back into Connorous's account I can show how the block user
          button works, by clicking "Block" under PC Gamer's username in the
          friends list. PC Gamer is moved out of the friends list and into the
          blocked list.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook33.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook34.PNG"></img>
        </div>
        <br></br>
        <p>Clicking "Unblock" moves PC Gamer back the friends list.</p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook35.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook36.PNG"></img>
        </div>
        <br></br>
        <p>
          Changing login to Zelda Lord and scrolling down to the first post made
          by Connorous, you can see there are not "Edit" or "Delete" buttons, as
          Zelda Lord did not create the post they cannot delete or edit it.
          Scrolling up to the second post you can see there are "Edit" and
          "Delete" buttons because Zelda Lord is the creator of the post.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook37.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook38.PNG"></img>
        </div>
        <br></br>
        <p>
          Going to Zelda Lords contacts, you can see they are only friends with
          Connorous. Clicking on any user in your friends or friend requests
          lists takes you to their profile. Clicking a username in the user
          search results will also take you to their page. Clicking "Connorous"
          will take me to their page.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook39.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook40.PNG"></img>
        </div>
        <br></br>
        <p>
          Scrolling down shows that Connorous has one post with 3 likes and 2
          comments. I can show the likes to see who liked it. I can also show
          the comments. If you are not a friend of a user, you cannot post
          anything on their page including comments. You can also not like their
          posts. If you are blocked by the user, you will not be able to view
          their page.
        </p>
        <br></br>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook41.PNG"></img>
          <img src="/src/assets/node-react-socialbook/NodeJS_SocialBook42.PNG"></img>
        </div>
        <br></br>
        <img
          style={{ width: "60%", alignSelf: "center", outline: "none" }}
          src="/src/assets/node-react-socialbook/NodeJS_SocialBook43.PNG"
        ></img>
        <br></br>
      </div>
    </>
  );
}

export default NodeJSReactJSSocialBookAppProjectContent;
