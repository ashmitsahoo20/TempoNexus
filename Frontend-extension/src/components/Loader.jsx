import { motion } from "motion/react";

function Loader() {
  return (
    <div className="min-h-screen bg-app flex flex-col items-center justify-center">
      <svg width="60" height="60" viewBox="0 0 50 50">
        {[0, 0.1, 0.2, 0.3, 0.4].map((delay, idx) => (
          <circle key={idx} cx={10 + idx * 8} cy="25" r="2.5" fill="var(--color-brand)">
            <animate
              attributeName="cy"
              values="25;19;25;31;25"
              dur="1s"
              begin={`${delay}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="1;0.35;1"
              dur="1s"
              begin={`${delay}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
      </svg>
      <div className="mt-4 flex items-center justify-center space-x-1">
        <span className="text-brand font-semibold text-lg tracking-wider">
          Loading
        </span>
        {[0, 0.15, 0.3].map((delay, idx) => (
          <motion.span
            key={idx}
            className="text-brand font-semibold text-lg"
            animate={{ opacity: [0, 1, 0] }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              delay,
              times: [0, 0.5, 1],
            }}
          >
            .
          </motion.span>
        ))}
      </div>
    </div>
  );
}

export default Loader;
