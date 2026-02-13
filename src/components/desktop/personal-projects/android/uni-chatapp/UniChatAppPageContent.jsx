import { useEffect } from "react";
import "../../PersonalProjects.css";

function AndoridChatAppPageContent() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="ProjectPage">
      <h1 className="smaller">Chat App University Project</h1>
      <p>
        For my ITC209 Android App Development University class app project I
        decided to try to create a chat app with <span>Java</span> using a
        Google <span>Firebase</span> database. I was new to using Google{" "}
        <span>Firebase</span>, so I used this{" "}
        <a href="https://www.youtube.com/watch?v=ENK4ONrRm8s&list=PLam6bY5NszYOhXkY7jOS4EQAKcQwkXrp4&index=2">
          Android Chat App Development
        </a>{" "}
        YouTube tutorial series to help me learn it. My app is similar, but I've
        changed some of the features and used my own colours. I called my app
        Chateract. To see a demo of my app you can watch my{" "}
        <a href="https://www.youtube.com/watch?v=1kRi8Y7PYIY">
          ITC209 Chateract App Project Presentation
        </a>{" "}
        on YouTube. Skip ahead to the 16 minute mark to skip the explanation and
        see the demo. I've uploaded a copy of the project to my{" "}
        <a href="https://github.com/Connorous/Messaging-App">GitHub</a>.
      </p>
      <br></br>
      <div className="androidapp-img-grid">
        <img src="/public/assets/uni-chatapp/chat app sign up.jpg"></img>
        <img src="/public/assets/uni-chatapp/chat app sign up details entered.jpg"></img>
        <img src="/public/assets/uni-chatapp/chat app sign in.jpg"></img>
        <img src="/public/assets/uni-chatapp/chat app sign in details entered.jpg"></img>
      </div>
      <br></br>
      <p>
        The app has both a sign up and sign in page. The sign up page uses a
        user's details to sign them up from an image. It also can use an image
        from their device for a profile picture. The home screen displays and
        chats with other users, pressing the plus button brings up a list of
        contacts to start a new chat with. Pressing the back arrow closes the
        list of users.
      </p>
      <br></br>
      <div className="androidapp-img-grid">
        <img src="/public/assets/uni-chatapp/chat app home screen.jpg"></img>
        <img src="/public/assets/uni-chatapp/chat app home screen contacts.jpg"></img>
        <img src="/public/assets/uni-chatapp/chat app messages.jpg"></img>
        <img src="/public/assets/uni-chatapp/chat app continued conversation.jpg"></img>
      </div>
      <br></br>
      <p>
        Clicking on a contact opens a chat activity where you can see messages
        you have sent or received, and send additional messages. You can type a
        message in the field at the bottom to type a message and press the
        triangle send button to send the message. When you receive a message you
        will get a notification at the top of the screen.
      </p>
      <br></br>
      <div className="androidapp-img-grid">
        <img src="/public/assets/uni-chatapp/chat app notification.jpg"></img>
        <img src="/public/assets/uni-chatapp/chat app menu.jpg"></img>
        <img src="/public/assets/uni-chatapp/chat app account info.jpg"></img>
        <img src="/public/assets/uni-chatapp/chat app account info.jpg"></img>
      </div>
      <br></br>
      <p>
        There is a triple line menu button on the home page, that brings up a
        menu with the option to see account info, use an interactive map or sign
        out. The account info button brings up a tab with the user's account
        information. The map service button brings up a large tab with a google
        map which has a button that gets your location and pins it on the map.
        The sign out button signs the user out and takes them back to the sign
        in page.
      </p>
    </div>
  );
}

export default AndoridChatAppPageContent;
