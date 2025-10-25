import Heading from "./components/Heading";
import Participants from "./components/Participants";
import GameElements from "./components/GameElements";
import Move from "./components/Move";
import WinnerResult from "./components/WinnerResult";
const App = () => {
  return (
    <div className="bg-[#2a2d32] flex flex-col items-center justify-center gap-15">
      <Heading />
      <Participants />
      <GameElements />
      <Move />
      <WinnerResult winner={"Player"} />
    </div>
  );
};

export default App;
