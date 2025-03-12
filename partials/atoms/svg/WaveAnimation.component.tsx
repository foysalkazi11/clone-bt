import React from "react";
// import { ReactComponent as DotAnimation } from './dot-animation.svg';

interface WaveAnimationProps {
  className?: string;
}

const WaveAnimation: React.FC<WaveAnimationProps> = ({ className }) => {
  return (
    <div className={className}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 30">
        <rect width="300" height="30" fill="transparent" rx="10" ry="10" />
        <style>
          {`
            @keyframes soundWaveRing {
              0%, 60%, 100% { height: 5px; }
              5%, 15%, 65%, 75% { height: 25px; }
              10%, 70% { height: 15px; }
            }

            .wave-line {
              animation: soundWaveRing 3s ease-in-out infinite;
              fill: var(--primary);
            }

            .line-1 { animation-delay: 0.00s; }
            .line-2 { animation-delay: 0.10s; }
            .line-3 { animation-delay: 0.20s; }
            .line-4 { animation-delay: 0.30s; }
            .line-5 { animation-delay: 0.40s; }
            .line-6 { animation-delay: 0.50s; }
            .line-7 { animation-delay: 0.60s; }
            .line-8 { animation-delay: 0.70s; }
            .line-9 { animation-delay: 0.80s; }
            .line-10 { animation-delay: 0.90s; }
            .line-11 { animation-delay: 1.00s; }
            .line-12 { animation-delay: 1.10s; }
            .line-13 { animation-delay: 1.20s; }
            .line-14 { animation-delay: 1.30s; }
            .line-15 { animation-delay: 1.40s; }
            .line-16 { animation-delay: 1.50s; }
            .line-17 { animation-delay: 1.60s; }
            .line-18 { animation-delay: 1.70s; }
            .line-19 { animation-delay: 1.80s; }
            .line-20 { animation-delay: 1.90s; }
          `}
        </style>

        <g transform="translate(150, 15)">
          {/* First set of lines */}
          <rect
            className="wave-line line-1"
            x="-120"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-2"
            x="-112"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-3"
            x="-104"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-4"
            x="-96"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-5"
            x="-88"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-6"
            x="-80"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-7"
            x="-72"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-8"
            x="-64"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-9"
            x="-56"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-10"
            x="-48"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />

          {/* Second set of lines */}
          <rect
            className="wave-line line-11"
            x="-40"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-12"
            x="-32"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-13"
            x="-24"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-14"
            x="-16"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-15"
            x="-8"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-16"
            x="0"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-17"
            x="8"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-18"
            x="16"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-19"
            x="24"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-20"
            x="32"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />

          {/* Additional lines */}
          <rect
            className="wave-line line-1"
            x="40"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-2"
            x="48"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-3"
            x="56"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-4"
            x="64"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-5"
            x="72"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-6"
            x="80"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-7"
            x="88"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-8"
            x="96"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-9"
            x="104"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-10"
            x="112"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
          <rect
            className="wave-line line-11"
            x="120"
            y="-12.5"
            width="3"
            height="25"
            rx="1.5"
          />
        </g>
      </svg>
    </div>
  );
};

// const WaveAnimation: React.FC<WaveAnimationProps> = ({ className }) => {
//   return (
//     <div className={className}>
//       <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 30">
//         <rect width="200" height="30" fill="transparent" rx="10" ry="10" />
//         <style>
//           {`
//             @keyframes soundWaveRing {
//               0%, 60%, 100% { height: 3px; }
//               5%, 15%, 65%, 75% { height: 15px; }
//               10%, 70% { height: 8px; }
//             }

//             .wave-line {
//               animation: soundWaveRing 3s ease-in-out infinite;
//               fill: var(--primary);
//             }

//             .wave-line:nth-child(1) { animation-delay: 0s; }
//             .wave-line:nth-child(2) { animation-delay: 0.1s; }
//             .wave-line:nth-child(3) { animation-delay: 0.2s; }
//             .wave-line:nth-child(4) { animation-delay: 0.3s; }
//             .wave-line:nth-child(5) { animation-delay: 0.4s; }
//             .wave-line:nth-child(6) { animation-delay: 0.5s; }
//             .wave-line:nth-child(7) { animation-delay: 0.6s; }
//             .wave-line:nth-child(8) { animation-delay: 0.7s; }
//             .wave-line:nth-child(9) { animation-delay: 0.8s; }
//             .wave-line:nth-child(10) { animation-delay: 0.9s; }
//             .wave-line:nth-child(11) { animation-delay: 1s; }
//             .wave-line:nth-child(12) { animation-delay: 1.1s; }
//             .wave-line:nth-child(13) { animation-delay: 1.2s; }
//             .wave-line:nth-child(14) { animation-delay: 1.3s; }
//             .wave-line:nth-child(15) { animation-delay: 1.4s; }
//             .wave-line:nth-child(16) { animation-delay: 1.5s; }
//             .wave-line:nth-child(17) { animation-delay: 1.6s; }
//             .wave-line:nth-child(18) { animation-delay: 1.7s; }
//             .wave-line:nth-child(19) { animation-delay: 1.8s; }
//             .wave-line:nth-child(20) { animation-delay: 1.9s; }
//           `}
//         </style>

//         <g transform="translate(100, 15)">
//           {Array.from({ length: 21 }).map((_, index) => (
//             <rect
//               key={index}
//               className="wave-line"
//               x={-80 + index * 8}
//               y="-7.5"
//               width="3"
//               height="15"
//               rx="1.5"
//             />
//           ))}
//         </g>
//       </svg>
//     </div>
//   );
// };

export default WaveAnimation;
