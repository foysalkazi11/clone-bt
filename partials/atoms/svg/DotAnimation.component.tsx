import React from "react";
// import { ReactComponent as DotAnimation } from './dot-animation.svg';

interface DotAnimationProps {
  className?: string;
}

const DotAnimation: React.FC<DotAnimationProps> = ({ className }) => {
  return (
    <div
      className={`ringing-animation flex justify-center items-center ${className || ""}`}
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 20">
        <rect width="300" height="20" fill="transparent" rx="10" ry="10" />
        <style>
          {`
            .dot {
              fill: #FFFFFF;
            }
            
            @keyframes activateDot {
              0%, 100% { fill: #FFFFFF; }
              40%, 60% { fill: var(--primary,#6B46C1); }
            }
            
            .dot-1 { animation: activateDot 4s linear infinite; animation-delay: 0.0s; }
            .dot-2 { animation: activateDot 4s linear infinite; animation-delay: 0.4s; }
            .dot-3 { animation: activateDot 4s linear infinite; animation-delay: 0.8s; }
            .dot-4 { animation: activateDot 4s linear infinite; animation-delay: 1.2s; }
            .dot-5 { animation: activateDot 4s linear infinite; animation-delay: 1.6s; }
            .dot-6 { animation: activateDot 4s linear infinite; animation-delay: 2.0s; }
            .dot-7 { animation: activateDot 4s linear infinite; animation-delay: 2.4s; }
            .dot-8 { animation: activateDot 4s linear infinite; animation-delay: 2.8s; }
            .dot-9 { animation: activateDot 4s linear infinite; animation-delay: 3.2s; }
            .dot-10 { animation: activateDot 4s linear infinite; animation-delay: 3.6s; }
          `}
        </style>

        <g transform="translate(135, 10)">
          <circle className="dot dot-1" cx="-120" cy="0" r="6" />
          <circle className="dot dot-2" cx="-90" cy="0" r="6" />
          <circle className="dot dot-3" cx="-60" cy="0" r="6" />
          <circle className="dot dot-4" cx="-30" cy="0" r="6" />
          <circle className="dot dot-5" cx="0" cy="0" r="6" />
          <circle className="dot dot-6" cx="30" cy="0" r="6" />
          <circle className="dot dot-7" cx="60" cy="0" r="6" />
          <circle className="dot dot-8" cx="90" cy="0" r="6" />
          <circle className="dot dot-9" cx="120" cy="0" r="6" />
          <circle className="dot dot-10" cx="150" cy="0" r="6" />
        </g>
      </svg>
    </div>
  );
};

export default DotAnimation;
