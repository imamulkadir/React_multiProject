import "./App.css";
import Accordion from "./components/Accordion/Accordion";
import ImageSlider from "./components/ImageSlider/ImageSlider";
import LoadMoreData from "./components/LoadMoreData/LoadMoreData";
import RandomColorGenerator from "./components/RandomColorGenerator/RandomColorGenerator";
import StartRating from "./components/StartRating/StartRating";

function App() {
  return (
    <div className="App">
      {/* <Accordion />
      <RandomColorGenerator />
      <StartRating numOfStars={10} />
      <ImageSlider
        url={"https://picsum.photos/v2/list"}
        page={"1"}
        limit={"10"}
      /> */}
      <LoadMoreData />
    </div>
  );
}

export default App;
