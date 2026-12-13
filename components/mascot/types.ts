export type MascotState =
  | "IDLE"
  | "BLINK"
  | "BLINKING"
  | "WAVING"
  | "CURIOUS"
  | "POINTING"
  | "WATCHING"
  | "HAPPY"
  | "SURPRISED"
  | "WALKING"
  | "RUNNING"
  | "JUMPING"
  | "FLYING"
  | "LANDING"
  | "STANDING"
  | "SITTING"
  | "SITTING_SWINGING_LEGS"
  | "PICKED_UP"
  | "DRAGGING"
  | "THINKING"
  | "SPEAKING"
  | "SLEEPING"
  | "CELEBRATING";

export type MascotMood = "friendly" | "curious" | "excited" | "sleepy";

export interface MascotPosition {
  x: number;
  y: number;
  name?: "home" | "peek" | "perch" | "close" | "custom";
}

export interface LandingSurface {
  id: string;
  name: string;
  type: "card" | "hero" | "about" | "contact" | "panel" | "default";
  x: number;
  y: number;
  width: number;
  height: number;
  anchorX: number;
  anchorY: number;
  element?: HTMLElement;
}

export interface FlightTrajectory {
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  arcHeight: number;
  duration: number;
  startTime: number;
}

export interface ThrusterParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  life: number;
  size: number;
}

export interface SparkleParticle {
  id: number;
  x: number;
  targetX: number;
  y: number;
  scale: number;
  type: "heart" | "sparkle" | "exclamation" | "sleep_z" | "star";
}

export interface MascotContextMessage {
  text: string;
  subtext?: string;
  emoji?: string;
}
