import { useEffect } from "react";

function ASPNETShoppingAppProjectContent() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <div className="ProjectPage">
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
              width: "10%",
              border: "none",
              outline: "none",
            }}
            src="/src/assets/csharp-shoppingapp/aspnet-svgrepo-com.svg"
          ></img>
          <h1 className="smaller">Shopping App</h1>
        </div>

        <p>
          To further my learning with <span>C#</span>, I decided to try and
          learn some of the <span>ASP.NET CORE</span> framework which is used
          for creating web applications and APIs. I watched some additional
          tutorials on making a shopping app and decided to make a game store
          shopping app. I've uploaded a copy of the project to my{" "}
          <a href="https://github.com/Connorous/Csharp-Prac-ASPNet-Shopping-App">
            GitHub
          </a>
          .
        </p>
        <p>
          Here is the database design I came up with. There are a lot of tables,
          so I've added some zoomed images below.
        </p>
        <img
          style={{
            width: "80%",
            justifySelf: "center",
            margin: "auto",
            outline: "none",
          }}
          src="/src/assets/csharp-shoppingapp/shoppingapp_database_design.PNG"
        ></img>
        <p>
          The item table is used to store information about each item or
          product. It uses ids from the category, brand, developer and platform
          tables to define an item's category, brand, developer and platform.
          Each item also has a name and an image string for the location name of
          an image.
        </p>
        <img
          style={{
            width: "80%",
            justifySelf: "center",
            margin: "auto",
            outline: "none",
          }}
          src="/src/assets/csharp-shoppingapp/shoppingapp_database_design2.PNG"
        ></img>
        <p>
          The shopping cart uses the user's id, so each user has a shopping
          cart. Cart items are linked to a user's cart via the id of the
          shopping cart. The cart item uses an id of the item table to determine
          what item is in the cart. It stores the price of the item and quantity
          of the item in the cart. The store table has an id and location of the
          store. Store items reference a store with a storeId to idenifty what
          store the item is at. They also use itemId to reference what item is
          been stored. A quantity field is used to keep track of how many items
          are in stock.
        </p>
        <img
          style={{
            width: "80%",
            justifySelf: "center",
            margin: "auto",
            outline: "none",
          }}
          src="/src/assets/csharp-shoppingapp/shoppingapp_database_design3.PNG"
        ></img>
        <br></br>
        <p>
          Selecting the category dropdown provides a few different options
          including Game Console, Video Game, Trading Cards and Tabletop Game.
          Pressing Search after selecting a category will filter the items
          displayed on the page. For demonstration purposes, my site only has
          four games. Selecting the brand dropdown provides a few different
          brands to choose from including Sony, Pokemon, and Wizards of The
          Coast. Pressing Search after selecting a brand will filter the items
          displayed on the page.
        </p>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_home.png"></img>
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_home_category_search.png"></img>
        </div>
        <br></br>
        <p>
          Selecting the platform dropdown provides a few different game
          platforms to choose from including PS5, PS4, Xbox One, Xbox Series X,
          PC, and Nintendo Switch. Pressing Search after selecting a platform
          will filter the items displayed on the page. You do not need to only
          use one filter at a time, you can search using one, two, three or four
          filters.
        </p>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_home_platform_search.png"></img>
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_home_developer_search.png"></img>
        </div>
        <br></br>
        <p>Here's an example of using two filters:</p>
        <img
          style={{
            width: "80%",
            justifySelf: "center",
            margin: "auto",
            outline: "none",
          }}
          src="/src/assets/csharp-shoppingapp/shoppingapp_home_4_search.png"
        ></img>
        <br></br>
        <p>
          Of course you can also search by name by typing the first letter or
          name of the item you're looking for in the search bar. Pressing the
          reset button resets all filters and search terms. Here's an example of
          using the letter P or the term MTG:
        </p>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_home_name_search.png"></img>
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_home_name_search2.png"></img>
        </div>
        <br></br>
        <p>
          Clicking on the magic commander deck displays a page presenting more
          information on the item. The information includes the name of the
          item, price, if it is in stock and where (for demo purposes it is only
          in stock at one place), if it is available for delivery (which is
          currently always true), and a detailed description of the item. There
          is also an add to cart button, so you can add the item to your cart.
        </p>
        <img
          style={{
            width: "80%",
            justifySelf: "center",
            margin: "auto",
            outline: "none",
          }}
          src="/src/assets/csharp-shoppingapp/shoppingapp_viewitem.png"
        ></img>
        <p>
          For example here is another item which is in stock at a different
          store:
        </p>
        <img
          style={{
            width: "80%",
            justifySelf: "center",
            margin: "auto",
            outline: "none",
          }}
          src="/src/assets/csharp-shoppingapp/shoppingapp_viewitem2.png"
        ></img>
        <br></br>
        <p>
          If you try to add an item to your cart, but aren't logged in, you will
          be sent to the log in page. This login service is provided by
          Microsoft as part of the ASP.NET framework. If you're not registered
          you can click register to register for an account. I'm not using any
          services so the accounts exist as entries in my PostgreSQL database.
          On the register page, I can enter an email and password to create an
          account.
        </p>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_must_login.png"></img>
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_register.png"></img>
        </div>
        <br></br>
        <p>
          After registering you need to confirm your email by clicking link.
          Once confirmed you can login.
        </p>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_register3.png"></img>
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_register4.png"></img>
        </div>
        <br></br>
        <p>
          Back at the login page I'll show trying to login. The login was a
          success, as I am returned to the home page and my fake email is
          displayed at the top.
        </p>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_login.png"></img>
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_login2.png"></img>
        </div>
        <br></br>
        <p>
          Now when I try adding items to my cart, the number next to the cart
          symbol increases. Clicking on the cart brings you to the cart page
          which lists you cart items, their price and quantity. There are plus
          and minus buttons for increasing or decreasing the quantity of an
          item. There a drop downs to select order and payment types.
        </p>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_add_cartitems.png"></img>
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_cart.png"></img>
        </div>
        <br></br>
        <p>
          As the number of items is changed, the total price is automatically
          recalculated. To show this I've added a few extra of Knack and Horizon
          Zero Dawn. Decreasing the number of items to zero removes it from the
          cart.
        </p>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_cart2.png"></img>
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_cart3.png"></img>
        </div>
        <br></br>
        <p>
          Order options include pickup or delivery. If pickup is selected the
          app will show stores where the cart items are in stock. If there are
          no stores where both items can be found, there a message informing you
          of this prompting you to use delivery instead. For the purpose of this
          demo, trading cards and playstation games are at two different stores.
        </p>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_cart4.png"></img>
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_cart5.png"></img>
        </div>
        <br></br>
        <p>
          Selecting delivery instead will inform you that there is a $50
          delivery fee.You can choose to pay on checkout or pay later.
        </p>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_cart6.png"></img>
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_cart7.png"></img>
        </div>
        <br></br>
        <p>
          To demonstrate I'll try paying later. Upon pressing checkout the app
          returns you to the home page. You'll also notice the cart is now
          empty.
        </p>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_cart8.png"></img>
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_paylater.png"></img>
        </div>
        <br></br>
        <p>
          Clicking on your email displayed at the top and the clicking orders
          link, takes you to the orders page. The orders page lists any orders
          you've made including the items, item quantity, total price and
          whether an order is paid. The order I made earlier is listed as not
          paid. There is also a pay now button.
        </p>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_paylater2.png"></img>
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_paylater3.png"></img>
        </div>
        <br></br>
        <p>
          Clicking pay now takes you to this payment details page with the total
          below. It requires billing information including credit card numbers,
          address, zipcode, and phone number. Since this is a fake shop I can
          enter fake numbers and a fake address. I can only enter up to 16
          numbers in credit card, 3 in security code, 10 in phone number and 4
          in zipcode.
        </p>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_paylater4.png"></img>
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_paylater5.png"></img>
        </div>
        <br></br>
        <p>
          Clicking confirm purchase takes you to the payment successful page.
          Currently this always happens regardless of what card, phone or zip
          numbers you use (apart from 0). You can see in the orders page now
          that the order is payed for.
        </p>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_paylater6.png"></img>
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_paylater7.png"></img>
        </div>
        <br></br>
        <p>
          Adding a different item to my cart, if I select pickup this shows
          stores where the item is in stock, a drop down will appear below
          listing locations where the item is in stock. For this demo I've only
          added this item to one store, but if I added it to multiple stores
          they would all be listed. Because a store is selected in the order
          options there is a third option to pay at store.
        </p>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_payInStore.png"></img>
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_payInStore2.png"></img>
        </div>
        <br></br>
        <p>
          Like pay later, when you use pay at store you are sent to the home
          page when clicking checkout. In the orders page you can see that the
          order is listed as not yet paid for, but it also mentions that you may
          pay in store. The location of the store is also listed on the left.
        </p>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_payInStore3.png"></img>
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_payInStore4.png"></img>
        </div>
        <br></br>
        <p>
          Creating another order, I'll try using pay on checkout. Clicking
          checkout will take your straight to the payment details page.
        </p>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_payOnCheckout.png"></img>
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_payOnCheckout2.png"></img>
        </div>
        <br></br>
        <p>
          Filling in the billing information and clicking confirm purchase will
          bring you to the purchase successful page. For pickup orders the store
          location is listed on the left. The order can be seen in the orders
          page, listed as paid for.
        </p>
        <div className="Unreal-gifs-flex">
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_payOnCheckout3.png"></img>
          <img src="/src/assets/csharp-shoppingapp/shoppingapp_payOnCheckout4.png"></img>
        </div>
        <br></br>
        <br></br>
      </div>
    </>
  );
}

export default ASPNETShoppingAppProjectContent;
