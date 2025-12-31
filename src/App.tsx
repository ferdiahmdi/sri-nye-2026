import { useEffect, useState } from "react";
import { api } from "./api";
import { Participant, GameState, SpinMode } from "./types";
import { Wheel } from "./components/Wheel";
import { ParticipantList } from "./components/ParticipantList";
import { Controls } from "./components/Controls";
import { FateModal } from "./components/FateModal";

function App() {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [gameState, setGameState] = useState<GameState>({
    shuffled: false,
    worstGiftId: null
  });
  const [winner, setWinner] = useState<Participant | null>(null);
  const [spinTarget, setSpinTarget] = useState<Participant | null>(null);
  const [spinMode, setSpinMode] = useState<SpinMode>("PICK");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);

  // Load initial data
  useEffect(() => {
    const loadData = async () => {
      const [pData, gData] = await Promise.all([
        api.getParticipants(),
        api.getGameState()
      ]);
      setParticipants(pData);
      setGameState(gData);
    };
    loadData();
  }, []);

  const handleSetWorst = async (giftId: number) => {
    // Find who brought this gift
    const giver = participants.find((p) => p.id === giftId);
    if (!giver) return;

    // Update local state
    const updates = participants.map((p) => ({
      ...p,
      isWorst: p.id === giftId
    }));
    setParticipants(updates);
    setGameState((prev) => ({ ...prev, worstGiftId: giftId }));

    // DB updates
    await Promise.all(updates.map((p) => api.updateParticipant(p)));
    await api.updateGameState({ ...gameState, worstGiftId: giftId });
  };

  const handleSpin = () => {
    const eligibleParticipants = participants.filter((p) => !p.hasWon);
    if (eligibleParticipants.length === 0) {
      alert("Semua peserta sudah menang!");
      return;
    }

    // 1. Pick Random Winner from eligible using CSPRNG
    const randomBuffer = new Uint32Array(1);
    window.crypto.getRandomValues(randomBuffer);
    // Modulo bias is negligible here for small participant lists
    const randomIndex = randomBuffer[0] % eligibleParticipants.length;

    const selectedWinner = eligibleParticipants[randomIndex];

    setWinner(selectedWinner);
    setSpinTarget(selectedWinner);
    setIsSpinning(true);
  };

  const onSpinEnd = () => {
    setIsSpinning(false);
    setSpinTarget(null); // Reset target so we can spin again later
    setIsModalOpen(true);
  };

  const onModalClose = async () => {
    setIsModalOpen(false);
    if (winner) {
      // Mark winner as hasWon
      const updatedParticipants = participants.map((p) =>
        p.id === winner.id ? { ...p, hasWon: true } : p
      );
      setParticipants(updatedParticipants);
      await api.updateParticipant({ ...winner, hasWon: true });
      setWinner(null);
    }
  };

  const handleToggleWin = async (participant: Participant) => {
    const newStatus = !participant.hasWon;
    const updatedParticipants = participants.map((p) =>
      p.id === participant.id ? { ...p, hasWon: newStatus } : p
    );
    setParticipants(updatedParticipants);
    await api.updateParticipant({ ...participant, hasWon: newStatus });
  };

  const handleReset = async () => {
    if (
      confirm(
        "Apakah Anda yakin ingin mereset permainan? Ini akan menghapus semua status."
      )
    ) {
      await api.resetGame(participants);
      // Reload state
      const [pData, gData] = await Promise.all([
        api.getParticipants(),
        api.getGameState()
      ]);
      setParticipants(pData);
      setGameState(gData);
      setWinner(null);
    }
  };

  return (
    <div className="h-screen bg-brand-black flex flex-col overflow-hidden">
      <header className="p-4 text-center border-b border-brand-green/30 bg-brand-black/50 backdrop-blur-sm z-40 shrink-0">
        <h1 className="text-3xl md:text-4xl font-black text-brand-yellow tracking-tighter drop-shadow-[0_2px_10px_rgba(242,230,101,0.3)]">
          TUKAR KADO TAHUN BARU 2026
        </h1>
      </header>

      <main className="flex-grow flex flex-col lg:flex-row items-center justify-center gap-8 p-4 w-full max-w-[1800px] mx-auto relative z-10 pb-24">
        {/* Wheel Section */}
        <section className="flex-1 flex justify-center items-center">
          <Wheel
            participants={participants.filter((p) => !p.hasWon)}
            spinToParticipant={spinTarget}
            onSpinEnd={onSpinEnd}
          />
        </section>

        {/* List Section */}
        <section className="w-full lg:w-[400px] xl:w-[500px] bg-brand-black/30 p-6 rounded-2xl border border-brand-green/20 backdrop-blur-sm">
          <h2 className="text-xl font-bold text-brand-greenLight mb-4 text-center uppercase tracking-widest">
            DAFTAR PESERTA
          </h2>
          <ParticipantList
            participants={participants}
            shuffled={true}
            onToggleWin={handleToggleWin}
          />
        </section>
      </main>

      <Controls
        participants={participants}
        isSpinning={isSpinning}
        onSpin={handleSpin}
        onSetWorst={handleSetWorst}
        onReset={handleReset}
        spinMode={spinMode}
        setSpinMode={setSpinMode}
      />

      <FateModal
        isOpen={isModalOpen}
        winner={winner}
        spinMode={spinMode}
        onClose={onModalClose}
      />
    </div>
  );
}

export default App;
