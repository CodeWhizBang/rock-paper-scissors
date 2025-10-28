import Heading from "./components/Heading";
import Participants from "./components/Participants";
import GameElements from "./components/GameElements";
import Move from "./components/Move";
import WinnerResult from "./components/WinnerResult";
import {
  useCpu,
  useGameCondition,
  useGameWinner,
  usePlayer,
  useRoundWinner,
} from "./store/store";
const App = () => {
  const resetUserScore = usePlayer((state) => state.resetScore);
  const resetCpuScore = useCpu((state) => state.resetScore);
  const setGameWinner = useGameWinner((state) => state.updateWinner);
  const setGameRunning = useGameCondition((state) => state.updateRunning);
  const setRoundWinner = useRoundWinner((state) => state.updateWinner);

  const reset = () => {
    resetCpuScore();
    resetUserScore();
    setGameWinner(null);
    setGameRunning(true);
    setRoundWinner("...");
  };

  return (
    <div className="bg-[#2a2d32] flex flex-col items-center justify-center gap-5">
      <Heading />
      <Participants />
      <GameElements />
      <Move />
      <WinnerResult />
      <button
        className="text-white border-2 border-[#72f3f8] hover:bg-[#373c42] pl-5 pr-5 pt-3 pb-3"
        onClick={reset}
      >
        RESET GAME
      </button>
    </div>
  );
};

export default App;
