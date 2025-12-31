import { Participant, SpinMode } from "../types";

interface ControlsProps {
  participants: Participant[];
  onSpin: () => void;
  onSetWorst: (id: number) => void;
  onReset: () => void;
  isSpinning: boolean;
  spinMode: SpinMode;
  setSpinMode: (mode: SpinMode) => void;
}

export const Controls = ({
  participants,
  onSpin,
  onSetWorst,
  onReset,
  isSpinning,
  spinMode,
  setSpinMode
}: ControlsProps) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-brand-black/90 border-t border-brand-green p-4 backdrop-blur-md z-50">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex bg-brand-black border border-brand-green rounded-lg overflow-hidden">
            <button
              onClick={() => setSpinMode("PICK")}
              className={`px-4 py-2 text-sm font-bold transition-colors ${
                spinMode === "PICK"
                  ? "bg-brand-green text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              BEBAS PILIH
            </button>
            <button
              onClick={() => setSpinMode("WORST")}
              className={`px-4 py-2 text-sm font-bold transition-colors ${
                spinMode === "WORST"
                  ? "bg-red-600 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              KADO TERSAMPAH
            </button>
          </div>

          <button
            onClick={onSpin}
            disabled={isSpinning}
            className="px-6 py-2 bg-brand-yellow hover:bg-brand-yellowLight text-brand-black font-bold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-[0_0_15px_rgba(242,230,101,0.4)]"
          >
            {isSpinning ? "Memutar..." : "PUTAR RODA"}
          </button>

          <button
            onClick={onReset}
            className="px-4 py-2 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white font-bold rounded-lg transition-colors text-sm"
          >
            Reset
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-brand-yellow font-bold text-sm">
            VOTE KADO TERSAMPAH:
          </span>
          <select
            aria-label="Vote kado TERSAMPAH"
            className="bg-brand-black border border-brand-green text-white rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-yellow"
            onChange={(e) => onSetWorst(Number(e.target.value))}
            defaultValue=""
          >
            <option value="" disabled>
              Pilih kado tersampah...
            </option>
            {participants.map((p) => (
              <option key={p.id} value={p.id}>
                {p.gift} ({p.name})
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
