import { Participant } from "../types";
import clsx from "clsx";

interface ParticipantListProps {
  participants: Participant[];
  shuffled: boolean;
  onToggleWin?: (participant: Participant) => void;
}

export const ParticipantList = ({
  participants,
  onToggleWin
}: ParticipantListProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-7xl mx-auto p-4">
      {participants.map((p) => {
        return (
          <div
            key={p.id}
            className={clsx(
              "relative p-4 rounded-xl border-2 transition-all duration-300 group",
              // p.hasWon ? "opacity-50 grayscale" : "opacity-100",
              p.isWorst
                ? "bg-red-900/30 border-red-500"
                : "bg-brand-black border-brand-green",
              "hover:border-brand-yellow hover:shadow-[0_0_15px_rgba(242,230,101,0.3)]"
            )}
          >
            {p.isWorst && (
              <div className="absolute -top-3 -right-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full animate-pulse z-10">
                KADO TERBURUK
              </div>
            )}

            {p.hasWon && (
              <div className="absolute -bottom-3 -left-3 bg-brand-yellow text-brand-black text-xs font-bold px-2 py-1 rounded-full z-10">
                SUDAH MENANG
              </div>
            )}

            {onToggleWin && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleWin(p);
                }}
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-brand-black/80 text-white text-xs px-2 py-1 rounded border border-white/20 hover:bg-brand-green"
                title={
                  p.hasWon
                    ? "Kembalikan ke roda putar"
                    : "Tandai sudah menang (hapus dari roda)"
                }
              >
                {p.hasWon ? "↺" : "✓"}
              </button>
            )}

            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-brand-yellow font-bold text-lg">
                  {p.name}
                </h3>
                <p className="text-gray-400 text-xs uppercase tracking-wider">
                  {p.gift}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
