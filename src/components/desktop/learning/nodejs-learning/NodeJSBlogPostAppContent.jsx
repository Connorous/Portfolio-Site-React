function NodeJSBlogPostAppContent() {
  return (
    <div className="PageSection">
      <p>
        For the next project in Odin Project course, I was tasked with making an
        API or backend app with <span>NodeJS</span> express and then two other
        frontend apps to login to it with. One frontend app needed to be able to
        view people's blogs and comment on them. The other had to allow author's
        of blogs to create blog posts. I called one app the "Blog Post Viewer"
        for viewers and the other the "Blog Post Writer" for blog writers. I've
        uploaded a copy of the project to my{" "}
        <a href="https://github.com/Connorous/NodeJS_Blog_App">GitHub</a>. There
        is an API folder for the backend, a frontend1 folder for the blog viewer
        app and a frontend2 folder for the blog writer app.
      </p>
      <div className="flex-learningimages">
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp1.PNG"
        ></img>
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp2.PNG"
        ></img>
      </div>
      <p>
        Both have the same login and signup system except that users who
        register via the blog post writer app are authors so they can write
        blogs.
      </p>
      <div className="flex-learningimages">
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp3.PNG"
        ></img>
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp4.PNG"
        ></img>
      </div>
      <br></br>
      <p>
        If I signup a user called Mike and login them in, a list of buttons with
        author emails is shown. Mike's email is shown at the top. There is also
        a logout button in the top nav menu.
      </p>
      <div className="flex-learningimages">
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp5.PNG"
        ></img>
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp6.PNG"
        ></img>
      </div>
      <br></br>
      <p>
        If I click on John's email a list of their blog posts will appear. If I
        press the "Write a Comment" button a text area will appear for me to
        write a comment. Pressing the "Post Comment" button will post the
        comment.
      </p>
      <div className="flex-learningimages">
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp7.PNG"
        ></img>
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp9.PNG"
        ></img>
      </div>
      <br></br>
      <p>
        If I click the "Edit" button a text area will appear where I can edit my
        comment. Pressing "Save Changes" saves the changes I've made, and
        pressing "Discard Changes" disards them returning the comment to it's
        original form.
      </p>
      <div className="flex-learningimages">
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp10.PNG"
        ></img>
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp11.PNG"
        ></img>
      </div>
      <br></br>
      <p>
        Scrolling down shows there is a comment on one of John's other posts by
        Connor. Since Mike didn't post this comment, they can't edit it.
      </p>
      <div className="flex-learningimages">
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp12.PNG"
        ></img>
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp13.PNG"
        ></img>
      </div>
      <br></br>
      <p>
        Clicking on Connor's email shows his posts. Clicking on Annie's shows
        she has only one blog post.
      </p>
      <div className="flex-learningimages">
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp14.PNG"
        ></img>
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp15.PNG"
        ></img>
      </div>
      <br></br>
      <p>
        Going back to the Blog Writer App. I'll make a user called Lesley. Since
        I'm making Lesley's account via the writer app Lesley will be an author
        who can write blog posts.
      </p>
      <div className="flex-learningimages">
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp16.PNG"
        ></img>
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp17.PNG"
        ></img>
      </div>
      <br></br>
      <p>
        The Blog Post Writer App is different, as it doesn't show other authors
        or their blog posts. It just allows a user to create blog posts.
        Clicking the "New Blog Post" button brings up a text area for a blog
        post title and another for the content of the post. I can also select if
        I want a blog post to be published meaning other will be able to see it.
        Clicking "Post on blog" posts the content to Lesley's blog.
      </p>
      <div className="flex-learningimages">
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp18.PNG"
        ></img>
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp19.PNG"
        ></img>
      </div>
      <br></br>
      <p>
        The new post can be seen on Lesley's blog. If I write another blog post
        and set it to not be published, It will appear on Lesley's list of blog
        posts, but not be visible to other users.
      </p>
      <div className="flex-learningimages">
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp20.PNG"
        ></img>
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp22.PNG"
        ></img>
      </div>
      <br></br>
      <p>
        Going back to the Blog Post Viewer App, you can see on Lesley's blog
        that there is only blog post, the one which was intended to be
        published. Blog posts like comments can be edited by clicking the "Edit"
        button. When editing the title, content and whether they are published
        can be changed. The "Delete" button deletes the blog post.
      </p>
      <div className="flex-learningimages">
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp23.PNG"
        ></img>
        <img
          style={{ width: "52%" }}
          src="/src/assets/nodejs/NodeJS_BlogApp24.PNG"
        ></img>
      </div>
      <br></br>
    </div>
  );
}

export default NodeJSBlogPostAppContent;
