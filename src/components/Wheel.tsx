import { motion } from "framer-motion";
import { Participant } from "../types";
import { useState, useEffect } from "react";

interface WheelProps {
  participants: Participant[];
  spinToParticipant: Participant | null;
  onSpinEnd: () => void;
}

export const Wheel = ({
  participants,
  spinToParticipant,
  onSpinEnd
}: WheelProps) => {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);

  useEffect(() => {
    if (spinToParticipant && participants.length > 0 && !isSpinning) {
      const index = participants.findIndex(
        (p) => p.id === spinToParticipant.id
      );
      if (index === -1) return;

      // Calculate target rotation
      const segmentSize = 360 / participants.length;

      // Add randomness to where it lands within the segment (allow up to 96% to touch edges for drama)
      const randomOffset = (Math.random() - 0.5) * (segmentSize * 0.96);

      // We want the target point of the segment to align with the pointer.
      // Segment i spans from [i*size] to [(i+1)*size].
      // Center is (i + 0.5) * size.
      const segmentTarget = (index + 0.5) * segmentSize + randomOffset;

      // The wheel starts with Segment 0 at 12 o'clock (due to -90deg rotate on SVG).
      // The pointer is at 3 o'clock (90 degrees).
      // We want: segmentTarget + Rotation = 90 (or 90 + 360*n)
      // Rotation = 90 - segmentTarget + 360 * Spins.

      // Add random spins (15 to 25) for more drama
      const spins = 15 + Math.floor(Math.random() * 10);

      // Ensure we always rotate forward by adding current rotation base
      const currentBase = Math.ceil(rotation / 360) * 360;
      const finalRotation = currentBase + spins * 360 - segmentTarget + 90;

      setIsSpinning(true);
      setRotation(finalRotation);
    }
  }, [spinToParticipant, participants]);

  return (
    <div className="relative w-[500px] h-[500px] md:w-[700px] md:h-[700px] mx-auto">
      {/* Pointer */}
      <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 z-20 w-0 h-0 border-t-[30px] border-t-transparent border-b-[30px] border-b-transparent border-r-[60px] border-r-brand-yellow drop-shadow-lg"></div>

      {/* Static Background Image */}
      <div className="absolute inset-0 rounded-full overflow-hidden bg-brand-black z-0">
        <img
          src="/static/favicon.png"
          alt="Wheel Background"
          className="w-full h-full object-cover opacity-60"
        />
      </div>

      <motion.div
        className="w-full h-full rounded-full border-8 border-brand-yellow overflow-hidden relative shadow-[0_0_50px_rgba(242,230,101,0.2)] z-10"
        animate={{ rotate: rotation }}
        transition={{ duration: 12, ease: [0.08, 0, 0.08, 1] }}
        onAnimationComplete={() => {
          if (isSpinning) {
            setIsSpinning(false);
            onSpinEnd();
          }
        }}
      >
        {/* SVG Wheel */}
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full transform -rotate-90 relative z-10"
        >
          {participants.map((p, i) => {
            const total = participants.length;
            const angle = 360 / total;
            const startAngle = i * angle;
            const endAngle = (i + 1) * angle;

            // Calculate path for segment
            const x1 = 50 + 50 * Math.cos((Math.PI * startAngle) / 180);
            const y1 = 50 + 50 * Math.sin((Math.PI * startAngle) / 180);
            const x2 = 50 + 50 * Math.cos((Math.PI * endAngle) / 180);
            const y2 = 50 + 50 * Math.sin((Math.PI * endAngle) / 180);

            const path = `M50,50 L${x1},${y1} A50,50 0 0,1 ${x2},${y2} Z`;

            // Handle odd number of participants to prevent same colors touching
            // Use semi-transparent colors to show the background image
            let fillColor =
              i % 2 === 0 ? "rgba(46, 92, 72, 0.7)" : "rgba(26, 26, 26, 0.7)";
            if (total % 2 !== 0 && i === total - 1) {
              fillColor = "rgba(74, 74, 74, 0.7)"; // Dark grey
            }

            return (
              <g key={p.id}>
                <path
                  d={path}
                  fill={fillColor}
                  stroke="#F2E665"
                  strokeWidth="0.5"
                />
                {/* Text Label */}
                <text
                  x="50"
                  y="50"
                  fill="#F2E665"
                  fontSize="4"
                  fontWeight="bold"
                  transform={`rotate(${
                    startAngle + angle / 2
                  }, 50, 50) translate(20, 1.5)`}
                  textAnchor="middle"
                >
                  {p.name}
                </text>
              </g>
            );
          })}
        </svg>
      </motion.div>

      {/* Center Hub */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-brand-yellow rounded-full flex items-center justify-center shadow-lg z-10 border-4 border-brand-black">
        <span className="text-2xl"></span>
      </div>
    </div>
  );
};
