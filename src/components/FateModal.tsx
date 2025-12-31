import { motion, AnimatePresence } from "framer-motion";
import { Participant, SpinMode } from "../types";

interface FateModalProps {
  isOpen: boolean;
  winner: Participant | null;
  spinMode: SpinMode;
  onClose: () => void;
}

export const FateModal = ({
  isOpen,
  winner,
  spinMode,
  onClose
}: FateModalProps) => {
  if (!isOpen || !winner) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0 }}
          className="bg-brand-black border-4 border-brand-yellow rounded-2xl p-8 max-w-2xl w-full text-center shadow-[0_0_50px_rgba(242,230,101,0.3)]"
        >
          <h2 className="text-4xl font-bold text-brand-yellow mb-2">WINNER!</h2>
          <div className="text-6xl mb-6"></div>
          <p className="text-5xl text-white font-black mb-8 drop-shadow-lg">
            {winner.name}
          </p>

          <div className="bg-brand-green/20 p-6 rounded-xl border border-brand-green mb-8">
            <p className="text-brand-greenLight uppercase tracking-widest text-sm font-bold mb-2">
              NASIB ANDA
            </p>
            <p className="text-3xl md:text-4xl font-black text-white leading-tight">
              {spinMode === "WORST"
                ? "SILAHKAN MENGAMBIL KADO TERSAMPAH!"
                : "SILAHKAN TUKAR KADO YANG DIINGINKAN!"}
            </p>
          </div>

          <button
            onClick={onClose}
            className="px-10 py-4 bg-brand-yellow text-brand-black text-xl font-black rounded-lg hover:bg-brand-yellowLight transform hover:scale-105 transition-all shadow-lg"
          >
            CONTINUE
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
