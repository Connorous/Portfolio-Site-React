function NodeJSInventoryManagmentAppContent() {
  return (
    <div className="PageSection">
      <p>
        Once I felt I had a handle for <span>Express</span>, the Odin Project
        challenged me to some projects by myself. One of the first projects in
        the <span>NodeJS</span>
        course was to create a NodeJS Express Inventory Management App. This
        involved having some categories, items and users stored in a MongoDB
        database. Users can look at, create, edit or delete items and
        categories. Users must login or register before they can do anything.
      </p>
      <div className="flex-learningimages">
        <img
          style={{ width: "50%" }}
          src="/src/assets/nodejs/NodeJS_Inventory_1.PNG"
        ></img>
        <img
          style={{ width: "50%" }}
          src="/src/assets/nodejs/NodeJS_Inventory_2.PNG"
        ></img>
      </div>
      <p>
        the "All items" link takes you to the a page which lists items. Clicking
        on an item link takes you to a page which shows more info about an item.
        You can also delete or update the item. The create item link takes you
        to a page where you can create an item.
      </p>
      <div className="flex-learningimages">
        <img
          style={{ width: "45%" }}
          src="/src/assets/nodejs/NodeJS_Inventory_3.PNG"
        ></img>
        <img
          style={{ width: "45%" }}
          src="/src/assets/nodejs/NodeJS_Inventory_4.PNG"
        ></img>
      </div>
      <br></br>
      <br></br>
      <div className="flex-learningimages">
        <img
          style={{ width: "45%" }}
          src="/src/assets/nodejs/NodeJS_Inventory_5.PNG"
        ></img>
        <img
          style={{ width: "45%" }}
          src="/src/assets/nodejs/NodeJS_Inventory_6.PNG"
        ></img>
      </div>
      <p>
        You can do the same with categories, but you cannot delete categories
        which items are listed as. The login system uses PassportJS to
        authenticate users. If the user is not logged in they will not be able
        to see a list of items or categories, and they cannot edit or delete
        anything. They will simply be denied access to these pages.
      </p>
      <img
        style={{ width: "45%" }}
        src="/src/assets/nodejs/NodeJS_Inventory_7.PNG"
      ></img>
      <br></br>
      <p>
        You can do the same with categories, but you cannot delete categories
        which items are listed as. The login system uses PassportJS to
        authenticate users. If the user is not logged in they will not be able
        to see a list of items or categories, and they cannot edit or delete
        anything. They will simply be denied access to these pages.
      </p>
      <div className="flex-learningimages">
        <img
          style={{ width: "60%" }}
          src="/src/assets/nodejs/NodeJS_Inventory_8.PNG"
        ></img>
        <img
          style={{ width: "35%" }}
          src="/src/assets/nodejs/NodeJS_Inventory_9.PNG"
        ></img>
      </div>
      <p>
        Admin users have the ability to see a list of users via the all users
        link, and create users via the create user link. Only admins can access
        these, as other users are denied access. I've uploaded a copy of the app
        to my{" "}
        <a href="https://github.com/Connorous/NodeJS_InventoryApp">GitHub</a>.
      </p>
    </div>
  );
}

export default NodeJSInventoryManagmentAppContent;
