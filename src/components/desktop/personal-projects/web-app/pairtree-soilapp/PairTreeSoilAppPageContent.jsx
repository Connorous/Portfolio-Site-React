import { useEffect } from "react";
import "../../PersonalProjects.css";

function PairTreeSoilAppPageContent() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="ProjectPage">
      <h1 className="smaller">PairTree Industry Sponsored Project</h1>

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
          src="/src/assets/pairtree/vue-svgrepo-com.svg"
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
        <img
          style={{
            borderRadius: "30px",
            width: "7%",
            border: "none",
            outline: "none",
          }}
          src="/src/assets/postgresql-logo-svgrepo-com.svg"
        ></img>
      </div>

      <p>
        For my <span>ITC303</span> Software Development Project 1 and{" "}
        <span>ITC309</span> Software Development Project 2 University classes,
        my group and I were tasked by our University's sponsor{" "}
        <a href="https://pairtree.co/">PairTree Intelligence</a> to create soil
        value interpolation algorithms in <span>PostgreSQL</span>. The values we
        need to interpolate included soil temperature, soil moisture and air
        temperature using data from soil probes. We tested various interpolation
        algorithms and settled on the IDW or{" "}
        <a href="https://gisgeography.com/inverse-distance-weighting-idw-interpolation/">
          Inverse Distance Weighted
        </a>{" "}
        to a Power algorithm. To find the total distance between soil probes or
        points we needed to interpolate, we used distance between coordinates as
        length of a triangle and difference in height as the height of a
        triangle to find the length of the hypotenuse with Pythagoras theorm. We
        used this length of the hypotenuse as the total distance between two
        points.
      </p>
      <p>
        To better visualise our results and expand our learning beyond just{" "}
        <span>PostgreSQL</span> database programming, my group and I created a{" "}
        <span>Vue.JS</span> application to be used as a front end and a{" "}
        <span>Node.JS</span> application to be used as a backend for
        communicating with our <span>PostgreSQL</span> database.{" "}
        <span>Vue.JS</span>
        applications cannot query a database, but can make requests over ports,
        so we used the <span>Node.JS</span> application like an API to listen
        for requests from our Vue.JS application and post queries to our
        database based on the requests. This could include getting data and
        passing it back to our <span>Vue.JS</span> application or making changes
        to our database.
      </p>
      <br></br>
      <img
        style={{ width: "80%", alignSelf: "center" }}
        src="/src/assets/pairtree/Soil_Interpolation_Application_Single_Point_Page.PNG"
      ></img>
      <br></br>
      <p>
        We also used a <span>Grafana</span> application to display a map of an
        area, connecting it our database to display the locations of and values
        recorded by soil probes in our database. This <span>Grafana</span> map
        was embedded in our <span>Vue.JS</span> pages. As shown on the map,
        black dots are soil probes, green dots are selected soil probes to be
        used for interpolation, and red dots are saved interpolated points.
        These points are also shown on a table to the right of the map. There
        are separate pages for single point interpolation and area
        interpolation. The form on the right of the map is used to interpolate a
        point based on certain parameters such as latitude and longitude,
        elevation, interpolation metric type (temperature, moisture, etc), and
        time the point should be interpolated within.
      </p>
      <br></br>
      <img
        style={{ width: "80%", alignSelf: "center" }}
        src="/src/assets/pairtree/Soil_Interpolation_Application_Area_Page.PNG"
      ></img>
      <br></br>
      <p>
        The area page has a slightly different form. It required coordinates for
        bottom left point and a top right point. It uses this to interpolate
        points from the bottom left to the top right, filling a database table
        with these points. The points are displayed by the Grafana map in
        heatmap mode. This heatmap mode is good for showing that interpolated
        points that are lower are usually near soil probes with lower recorded
        values and vice versa.
      </p>
      <br></br>
      <img
        style={{ width: "80%", alignSelf: "center" }}
        src="/src/assets/pairtree/Soil_Interpolation_Application_Area_Page_Sensor_List.PNG"
      ></img>
      <br></br>
      <p>
        On the right of the map is also a list of sensors from the database. The
        checkboxes can be checked or unchecked to select which sensors you want
        to use for interpolation. Clicking the select sensors button at the
        bottom will cause any checked sensors to be selected and unchecked
        sensors to be unselected. This works by added or removing sensors from a
        database table. Entries from this table will be used for interpolation.
        Here is an example of a heatmap generated with the points selected:
      </p>
      <br></br>
      <img
        style={{ width: "80%", alignSelf: "center" }}
        src="/src/assets/pairtree/Soil_Interpolation_Application_Area_Page_HeatMap.PNG"
      ></img>
      <br></br>
      <p>
        The heatmap in the image above shows that there are some points with
        higher values where it is redder. There are also some cooler areas
        around the black unselected sensors. Selecting all of the sensors and
        re-interpolating the area shows that there are some soil probes with
        higher values that were unselected, as there is a strongly red coloured
        area on the right side of the heatmap.
      </p>
      <img
        style={{ width: "80%", alignSelf: "center" }}
        src="/src/assets/pairtree/Soil_Interpolation_Application_Area_Page_HeatMap2.PNG"
      ></img>
      <p>
        For a demonstration of the <span>Vue.JS</span> soil interpolation
        application here is a link to the{" "}
        <a href="https://www.youtube.com/watch?v=uxTGWeE6uSk">
          Soil Interpolation Application Demo
        </a>{" "}
        made by my group member Gareth.
      </p>
    </div>
  );
}

export default PairTreeSoilAppPageContent;
