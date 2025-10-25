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
      <button className="text-white border-2 border-[#72f3f8] hover:bg-[#373c42] pl-5 pr-5 pt-3 pb-3">
        RESET GAME
      </button>
    </div>
  );
};

export default App;
