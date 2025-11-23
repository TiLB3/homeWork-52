import Card from "./components/Card/Card.tsx";

const App = () => (
  <>
    <div className={"playingCards faceImages"}>
      <Card
        rank={"q"}
        suit={"diams"}
      />
    </div>
  </>
);

export default App
