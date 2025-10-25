import Heading from "./components/Heading";
import Participants from "./components/Participants";
import GameElements from "./components/GameElements";
import Move from "./components/Move";
const App = () => {
  return (
    <div className="bg-[#2a2d32] h-screen w-screen flex flex-col items-center justify-center gap-15">
      <Heading />
      <Participants />
      <GameElements />
      <Move />
    </div>
  );
};

export default App;
