import { useMediaQuery } from "react-responsive";
import DesktopPage from "./components/desktop/main/Mainpage";
import MobilePage from "./components/mobile/main/Mainpage";
//import { MobilePage } from "./components/desktop/main/Mainpage"; //not setup yet

function App() {
  //const [count, setCount] = useState(0);

  const isDesktop = useMediaQuery({ minWidth: 1024 });
  const isMobile = useMediaQuery({ maxWidth: 1023 });
  console.log(isMobile);

  return (
    <>
      {isDesktop ? (
        <>
          <DesktopPage></DesktopPage>
        </>
      ) : (
        <></>
      )}
      {isMobile ? (
        <>
          <MobilePage></MobilePage>
        </>
      ) : (
        <></>
      )}
    </>
  );
}

export default App;
