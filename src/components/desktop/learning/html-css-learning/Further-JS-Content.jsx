function FurtherJsContent() {
  return (
    <div className="PageSection">
      <p>
        One of the tasks in the JavaScript section of the course was to create a
        slideshow with a timed transition from one image to another. Below are
        some pictures of the slideshow I made:
      </p>
      <div className="flex-learningimages">
        <img src="/src/assets/javascript/javascript_imageslideshow.PNG"></img>
        <img src="/src/assets/javascript/javascript_imageslideshow2.PNG"></img>
      </div>
      <p>
        The grey dots at the bottom are set to blue as the image transitions
        based on the index of the image. Next and Previous buttons can be used
        to navigate the images mannually.
      </p>
      <br></br>
      <p>
        Another task in the <span>JavaScript</span> section was to make a todos
        list app programmed with <span>JavaScript</span> using{" "}
        <span>Webpack</span>. A project needed to be created based on an
        inputted name, and todos or tasks for the project could be created by
        filling in the input fields for each todo item.
      </p>

      <img
        style={{ width: "80%" }}
        src="/src/assets/javascript/javascript_todos.PNG"
      ></img>
      <p>
        Project tasks are listed under the project once it is clicked on in the
        list of projects. I've kept the UI quite simple as JavaScript is used to
        create the list of tasks from a list of todo objects stored in each
        project. The list of projects used is saved to a file, so the tasks or
        projects are not lost on refreshing the page.
      </p>
      <img
        style={{ width: "80%" }}
        src="/src/assets/javascript/javascript_todos2.PNG"
      ></img>
      <p>
        More details about a task or todo can be shown or hidden. Additional
        notes on a task can be entered into the text field and saved by pressing
        the save button. Tasks can be deleted with the delete button.
      </p>
      <img
        style={{ width: "40%" }}
        src="/src/assets/javascript/javascript_todos3.PNG"
      ></img>
      <br></br>
      <br></br>
      <p>
        Another task in the <span>JavaScript</span> section was to make a linked
        list. This is a data structure, so instead of making some visual html to
        display it, I've used console logs. In my code of I've created a linked
        list factory on a separate file and imported it to use it create a
        linked list using a given list of numbers. Each node in the linked list
        has a reference to the next node and the previous node. Each number of
        the list is added to the linked list with the append method which
        appends a new node to the front of the linked list.
      </p>
      <div className="flex-learningimages">
        <img src="/src/assets/javascript/javascript_linkedlist.PNG"></img>
        <img src="/src/assets/javascript/javascript_linkedlist2.PNG"></img>
      </div>
      <br></br>
    </div>
  );
}

export default FurtherJsContent;
