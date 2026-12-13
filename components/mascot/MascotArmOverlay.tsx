"use client";

import { motion } from "framer-motion";

interface MascotArmOverlayProps {
  isWaving: boolean;
}

export function MascotArmOverlay({ isWaving }: MascotArmOverlayProps) {
  return (
    <div
      className="absolute pointer-events-none select-none z-20"
      style={{
        top: "58.4%",
        left: "68.8%",
        width: "11.6%",
        height: "11.2%",
      }}
      aria-hidden="true"
    >
      <motion.div
        className="w-full h-full"
        data-testid="mascot-arm-overlay"
        style={{
          transformOrigin: "28% 88%", // exact shoulder joint socket
        }}
        animate={
          isWaving
            ? {
                rotate: [0, -35, 15, -35, 0],
                transition: {
                  duration: 0.85,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }
            : {
                rotate: 0,
                transition: {
                  duration: 0.45,
                  ease: "easeOut",
                },
              }
        }
      >
        <svg
          viewBox="0 0 75 75"
          className="w-full h-full drop-shadow-sm"
          style={{ shapeRendering: "crispEdges", imageRendering: "pixelated" }}
        >
          <path d="M0 0h6v1h-6z M20 0h43v1h-43z M0 1h6v1h-6z M20 1h43v1h-43z M0 2h5v1h-5z M19 2h44v1h-44z M0 3h4v1h-4z M17 3h52v1h-52z M0 4h3v1h-3z M9 4h22v1h-22z M54 4h16v1h-16z M8 5h15v1h-15z M59 5h12v1h-12z M7 6h16v1h-16z M60 6h11v1h-11z M6 7h17v1h-17z M61 7h10v1h-10z M6 8h17v1h-17z M61 8h10v1h-10z M6 9h17v1h-17z M61 9h10v1h-10z M6 10h17v1h-17z M61 10h10v1h-10z M6 11h16v1h-16z M61 11h11v1h-11z M4 12h14v1h-14z M62 12h13v1h-13z M0 13h15v1h-15z M68 13h7v1h-7z M0 14h12v1h-12z M69 14h6v1h-6z M0 15h12v1h-12z M69 15h6v1h-6z M0 16h11v1h-11z M69 16h6v1h-6z M0 17h11v1h-11z M69 17h6v1h-6z M0 18h11v1h-11z M69 18h6v1h-6z M0 19h11v1h-11z M70 19h5v1h-5z M0 20h11v1h-11z M70 20h5v1h-5z M0 21h7v1h-7z M70 21h5v1h-5z M0 22h6v1h-6z M71 22h4v1h-4z M0 23h5v1h-5z M71 23h4v1h-4z M0 24h5v1h-5z M71 24h4v1h-4z M0 25h5v1h-5z M71 25h4v1h-4z M0 26h5v1h-5z M71 26h4v1h-4z M0 27h5v1h-5z M71 27h4v1h-4z M0 28h5v1h-5z M71 28h4v1h-4z M0 29h5v1h-5z M71 29h4v1h-4z M71 30h4v1h-4z M71 31h4v1h-4z M71 32h4v1h-4z M71 33h4v1h-4z M71 34h4v1h-4z M71 35h4v1h-4z M71 36h4v1h-4z M71 37h4v1h-4z M71 38h4v1h-4z M71 39h4v1h-4z M71 40h4v1h-4z M71 41h4v1h-4z M71 42h4v1h-4z M71 43h4v1h-4z M70 44h5v1h-5z M70 45h5v1h-5z M70 46h5v1h-5z M69 47h6v1h-6z M65 48h10v1h-10z M64 49h11v1h-11z M63 50h12v1h-12z M63 51h12v1h-12z M63 52h12v1h-12z M63 53h12v1h-12z M63 54h9v1h-9z M63 55h8v1h-8z M62 56h9v1h-9z M61 57h10v1h-10z M61 58h10v1h-10z M61 59h10v1h-10z M61 60h10v1h-10z M60 61h11v1h-11z M60 62h11v1h-11z M59 63h12v1h-12z M58 64h12v1h-12z M54 65h16v1h-16z M53 66h9v1h-9z M53 67h9v1h-9z M53 68h9v1h-9z M53 69h9v1h-9z M53 70h9v1h-9z M52 71h10v1h-10z M51 72h11v1h-11z M51 73h11v1h-11z M50 74h11v1h-11z" fill="#0B0E1B" />
          <path d="M6 0h1v1h-1z M19 0h1v1h-1z M63 0h1v1h-1z M6 1h1v1h-1z M18 1h2v1h-2z M63 1h1v1h-1z M5 2h2v1h-2z M13 2h1v1h-1z M16 2h3v1h-3z M63 2h6v1h-6z M4 3h2v1h-2z M8 3h9v1h-9z M69 3h2v1h-2z M3 4h2v1h-2z M7 4h2v1h-2z M31 4h23v1h-23z M70 4h2v1h-2z M0 5h3v1h-3z M6 5h2v1h-2z M23 5h6v1h-6z M31 5h23v1h-23z M55 5h4v1h-4z M71 5h1v1h-1z M6 6h1v1h-1z M23 6h37v1h-37z M71 6h1v1h-1z M5 7h1v1h-1z M23 7h38v1h-38z M71 7h1v1h-1z M5 8h1v1h-1z M23 8h38v1h-38z M71 8h1v1h-1z M23 9h38v1h-38z M71 9h1v1h-1z M5 10h1v1h-1z M23 10h38v1h-38z M71 10h2v1h-2z M4 11h2v1h-2z M22 11h39v1h-39z M72 11h3v1h-3z M0 12h4v1h-4z M18 12h44v1h-44z M15 13h2v1h-2z M20 13h48v1h-48z M12 14h57v1h-57z M12 15h57v1h-57z M11 16h1v1h-1z M13 16h56v1h-56z M11 17h1v1h-1z M13 17h56v1h-56z M11 18h58v1h-58z M11 19h57v1h-57z M69 19h1v1h-1z M11 20h1v1h-1z M13 20h57v1h-57z M7 21h63v1h-63z M6 22h1v1h-1z M8 22h1v1h-1z M10 22h61v1h-61z M5 23h66v1h-66z M5 24h64v1h-64z M70 24h1v1h-1z M5 25h66v1h-66z M5 26h66v1h-66z M5 27h66v1h-66z M5 28h66v1h-66z M5 29h66v1h-66z M0 30h71v1h-71z M5 31h1v1h-1z M7 31h64v1h-64z M7 32h64v1h-64z M7 33h64v1h-64z M7 34h64v1h-64z M6 35h1v1h-1z M8 35h63v1h-63z M6 36h2v1h-2z M9 36h62v1h-62z M7 37h64v1h-64z M8 38h2v1h-2z M12 38h59v1h-59z M10 39h2v1h-2z M13 39h58v1h-58z M12 40h1v1h-1z M14 40h57v1h-57z M13 41h56v1h-56z M70 41h1v1h-1z M14 42h57v1h-57z M14 43h57v1h-57z M14 44h56v1h-56z M14 45h1v1h-1z M16 45h54v1h-54z M15 46h1v1h-1z M17 46h53v1h-53z M16 47h48v1h-48z M65 47h4v1h-4z M0 48h2v1h-2z M18 48h47v1h-47z M1 49h1v1h-1z M19 49h1v1h-1z M21 49h41v1h-41z M63 49h1v1h-1z M1 50h1v1h-1z M20 50h1v1h-1z M22 50h41v1h-41z M0 51h2v1h-2z M21 51h1v1h-1z M23 51h40v1h-40z M0 52h2v1h-2z M22 52h41v1h-41z M0 53h1v1h-1z M2 53h1v1h-1z M23 53h1v1h-1z M25 53h38v1h-38z M0 54h3v1h-3z M24 54h1v1h-1z M26 54h37v1h-37z M72 54h3v1h-3z M0 55h2v1h-2z M3 55h2v1h-2z M24 55h2v1h-2z M27 55h36v1h-36z M71 55h1v1h-1z M0 56h4v1h-4z M5 56h1v1h-1z M26 56h3v1h-3z M30 56h30v1h-30z M61 56h1v1h-1z M71 56h1v1h-1z M0 57h5v1h-5z M6 57h1v1h-1z M29 57h1v1h-1z M31 57h30v1h-30z M71 57h1v1h-1z M0 58h5v1h-5z M6 58h1v1h-1z M29 58h26v1h-26z M57 58h1v1h-1z M59 58h2v1h-2z M71 58h1v1h-1z M0 59h8v1h-8z M30 59h1v1h-1z M32 59h23v1h-23z M59 59h2v1h-2z M71 59h1v1h-1z M0 60h8v1h-8z M31 60h1v1h-1z M33 60h22v1h-22z M59 60h2v1h-2z M71 60h1v1h-1z M0 61h9v1h-9z M32 61h1v1h-1z M34 61h21v1h-21z M56 61h1v1h-1z M58 61h2v1h-2z M71 61h1v1h-1z M0 62h10v1h-10z M33 62h1v1h-1z M35 62h25v1h-25z M71 62h1v1h-1z M0 63h11v1h-11z M34 63h1v1h-1z M36 63h19v1h-19z M56 63h3v1h-3z M71 63h1v1h-1z M0 64h10v1h-10z M11 64h1v1h-1z M35 64h5v1h-5z M41 64h17v1h-17z M70 64h2v1h-2z M0 65h11v1h-11z M12 65h2v1h-2z M40 65h2v1h-2z M52 65h2v1h-2z M70 65h1v1h-1z M0 66h14v1h-14z M15 66h1v1h-1z M42 66h1v1h-1z M52 66h1v1h-1z M62 66h8v1h-8z M0 67h17v1h-17z M43 67h1v1h-1z M51 67h2v1h-2z M62 67h1v1h-1z M0 68h18v1h-18z M44 68h2v1h-2z M51 68h2v1h-2z M62 68h1v1h-1z M0 69h16v1h-16z M17 69h1v1h-1z M46 69h2v1h-2z M51 69h2v1h-2z M62 69h1v1h-1z M0 70h20v1h-20z M47 70h3v1h-3z M51 70h2v1h-2z M62 70h1v1h-1z M0 71h21v1h-21z M50 71h2v1h-2z M62 71h1v1h-1z M0 72h20v1h-20z M21 72h1v1h-1z M50 72h1v1h-1z M62 72h1v1h-1z M0 73h21v1h-21z M22 73h2v1h-2z M50 73h1v1h-1z M62 73h1v1h-1z M0 74h20v1h-20z M23 74h4v1h-4z M49 74h1v1h-1z M61 74h2v1h-2z" fill="#FFFFFF" />
          <path d="M29 5h2v1h-2z M54 5h1v1h-1z M17 13h3v1h-3z M12 16h1v1h-1z M12 17h1v1h-1z M68 19h1v1h-1z M12 20h1v1h-1z M7 22h1v1h-1z M9 22h1v1h-1z M69 24h1v1h-1z M6 31h1v1h-1z M6 32h1v1h-1z M6 33h1v1h-1z M6 34h1v1h-1z M7 35h1v1h-1z M8 36h1v1h-1z M10 38h2v1h-2z M12 39h1v1h-1z M13 40h1v1h-1z M69 41h1v1h-1z M15 45h1v1h-1z M16 46h1v1h-1z M64 47h1v1h-1z M0 49h1v1h-1z M20 49h1v1h-1z M62 49h1v1h-1z M0 50h1v1h-1z M21 50h1v1h-1z M22 51h1v1h-1z M1 53h1v1h-1z M24 53h1v1h-1z M25 54h1v1h-1z M2 55h1v1h-1z M26 55h1v1h-1z M4 56h1v1h-1z M29 56h1v1h-1z M60 56h1v1h-1z M5 57h1v1h-1z M30 57h1v1h-1z M5 58h1v1h-1z M55 58h2v1h-2z M58 58h1v1h-1z M31 59h1v1h-1z M55 59h4v1h-4z M32 60h1v1h-1z M55 60h4v1h-4z M33 61h1v1h-1z M55 61h1v1h-1z M57 61h1v1h-1z M34 62h1v1h-1z M35 63h1v1h-1z M55 63h1v1h-1z M10 64h1v1h-1z M40 64h1v1h-1z M11 65h1v1h-1z M42 65h10v1h-10z M14 66h1v1h-1z M43 66h9v1h-9z M44 67h7v1h-7z M46 68h5v1h-5z M16 69h1v1h-1z M48 69h3v1h-3z M50 70h1v1h-1z M20 72h1v1h-1z M21 73h1v1h-1z M20 74h3v1h-3z" fill="#CBD0F6" />
          <path d="M0 31h4v1h-4z M33 64h2v1h-2z M34 65h6v1h-6z M32 66h10v1h-10z M27 67h3v1h-3z M31 67h12v1h-12z M25 68h7v1h-7z M33 68h11v1h-11z M24 69h22v1h-22z M24 70h23v1h-23z M23 71h27v1h-27z M22 72h28v1h-28z M24 73h26v1h-26z M27 74h22v1h-22z" fill="#0045B5" />
          <path d="M4 31h1v1h-1z M0 32h6v1h-6z M0 33h6v1h-6z M0 34h6v1h-6z M0 35h6v1h-6z M0 36h6v1h-6z M0 37h7v1h-7z M0 38h8v1h-8z M0 39h10v1h-10z M0 40h12v1h-12z M0 41h13v1h-13z M0 42h14v1h-14z M0 43h14v1h-14z M0 44h14v1h-14z M0 45h14v1h-14z M0 46h15v1h-15z M0 47h16v1h-16z M2 48h16v1h-16z M2 49h17v1h-17z M2 50h18v1h-18z M2 51h19v1h-19z M2 52h20v1h-20z M3 53h20v1h-20z M3 54h21v1h-21z M5 55h19v1h-19z M6 56h20v1h-20z M7 57h22v1h-22z M7 58h22v1h-22z M8 59h22v1h-22z M8 60h23v1h-23z M9 61h23v1h-23z M10 62h23v1h-23z M11 63h23v1h-23z M12 64h21v1h-21z M14 65h20v1h-20z M16 66h16v1h-16z M17 67h10v1h-10z M30 67h1v1h-1z M18 68h7v1h-7z M32 68h1v1h-1z M18 69h6v1h-6z M20 70h4v1h-4z M21 71h2v1h-2z" fill="#1265FF" />
        </svg>
      </motion.div>
    </div>
  );
}
