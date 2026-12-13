"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { usePathname } from "next/navigation";
import {
  MascotState,
  MascotPosition,
  LandingSurface,
  SparkleParticle,
  ThrusterParticle,
  MascotContextMessage,
} from "./types";

const ROUTE_MESSAGES: Record<string, MascotContextMessage> = {
  "/": {
    text: "Welcome to SK RAKIB's portfolio!",
    subtext: "Grab me to fly around, or watch me explore!",
    emoji: "🚀",
  },
  "/work": {
    text: "Check out CareerOS and VirtualOffice!",
    subtext: "Click any blue folder project card to inspect.",
    emoji: "💼",
  },
  "/experience": {
    text: "Verified engineering track record!",
    subtext: "Full-stack deliverables & high-impact systems.",
    emoji: "⭐",
  },
  "/about": {
    text: "Product-minded full-stack developer!",
    subtext: "Turning complex ideas into useful scalable apps.",
    emoji: "💡",
  },
  "/contact": {
    text: "Need high-impact engineering?",
    subtext: "Send a message or book a call directly!",
    emoji: "✉️",
  },
};

export function useMascotController(prefersReducedMotion: boolean | null) {
  const pathname = usePathname();

  // Character State
  const [state, setState] = useState<MascotState>("IDLE");
  const [speechMessage, setSpeechMessage] = useState<MascotContextMessage | null>(null);
  const [particles, setParticles] = useState<SparkleParticle[]>([]);
  const [thrusterParticles, setThrusterParticles] = useState<ThrusterParticle[]>([]);

  // Viewport Coordinates (world position in clientX / clientY)
  // Default will be initialized on mount to bottom-right
  const [mascotCoords, setMascotCoords] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const mascotCoordsRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isInitialized, setIsInitialized] = useState(false);
  const [isHomePosition, setIsHomePosition] = useState(true);

  // Sync ref with state
  useEffect(() => {
    mascotCoordsRef.current = mascotCoords;
  }, [mascotCoords]);

  // Active Perched Surface (if snapped to a card)
  const [currentSurface, setCurrentSurface] = useState<LandingSurface | null>(null);

  // Eye Look Direction (-1 to 1)
  const [lookDirection, setLookDirection] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isOverlayActive, setIsOverlayActive] = useState(false);

  // Drag State
  const [isDragging, setIsDragging] = useState(false);
  const isPointerDownRef = useRef(false);
  const hasMovedRef = useRef(false);
  const dragStartRef = useRef<{ pointerX: number; pointerY: number; mascotX: number; mascotY: number }>({
    pointerX: 0,
    pointerY: 0,
    mascotX: 0,
    mascotY: 0,
  });
  const dragVelocityRef = useRef<{ vx: number; vy: number; lastX: number; lastY: number; lastTime: number }>({
    vx: 0,
    vy: 0,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
  });

  // Hover & Click Tracking
  const [isHovered, setIsHovered] = useState(false);
  const clickCountRef = useRef(0);
  const clickTimerRef = useRef<NodeJS.Timeout | null>(null);
  const speechTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Activity & Locking
  const lastActivityRef = useRef(0);
  const isSleepingRef = useRef(false);
  const stateLockRef = useRef(false);
  const flightRafRef = useRef<number | null>(null);

  // Animation Action Lock: prevents cursor tracking ticks from immediately overwriting JUMPING or WAVING (~650ms)
  const [isActionLocked, setIsActionLocked] = useState(false);
  const isActionLockedRef = useRef(false);
  const actionLockTimerRef = useRef<NodeJS.Timeout | null>(null);
  const lastClickTimeRef = useRef(0);

  // Calculate default bottom-right home coordinates
  const calculateHomeCoords = useCallback(() => {
    if (typeof window === "undefined") return { x: 800, y: 600 };
    const width = window.innerWidth;
    const height = window.innerHeight;
    const mascotW = width < 640 ? 95 : width < 768 ? 120 : 155;
    const mascotH = mascotW * 1.03;
    const margin = width < 640 ? 16 : 28;
    return {
      x: Math.max(10, width - mascotW - margin),
      y: Math.max(10, height - mascotH - margin),
    };
  }, []);

  // Initialize coordinates on mount
  useEffect(() => {
    lastActivityRef.current = Date.now();
    const home = calculateHomeCoords();
    setMascotCoords(home);
    setIsInitialized(true);
  }, [calculateHomeCoords]);

  // Window resize handler: update position if at home
  useEffect(() => {
    const handleResize = () => {
      if (isHomePosition && !isDragging) {
        setMascotCoords(calculateHomeCoords());
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isHomePosition, isDragging, calculateHomeCoords]);

  // Helper to show speech temporarily
  const showSpeech = useCallback((msg: MascotContextMessage, duration = 4500) => {
    setSpeechMessage(msg);
    if (speechTimerRef.current) clearTimeout(speechTimerRef.current);
    speechTimerRef.current = setTimeout(() => {
      setSpeechMessage(null);
    }, duration);
  }, []);

  const dismissSpeech = useCallback(() => {
    if (speechTimerRef.current) clearTimeout(speechTimerRef.current);
    setSpeechMessage(null);
  }, []);

  // Set transient state helper
  const transientTimerRef = useRef<NodeJS.Timeout | null>(null);

  const setTransientState = useCallback(
    (newState: MascotState, durationMs: number, nextState: MascotState = "IDLE") => {
      if (transientTimerRef.current) {
        clearTimeout(transientTimerRef.current);
      }
      setState(newState);
      setIsOverlayActive(newState !== "IDLE");
      stateLockRef.current = true;

      transientTimerRef.current = setTimeout(() => {
        stateLockRef.current = false;
        setState(nextState);
        setIsOverlayActive(nextState !== "IDLE");
      }, durationMs);
    },
    []
  );

  // Route change awareness
  useEffect(() => {
    const normalizedPath = pathname
      ? pathname.length > 1
        ? pathname.replace(/\/$/, "")
        : pathname
      : "/";

    const routeMsg = ROUTE_MESSAGES[normalizedPath] || {
      text: "Exploring SK RAKIB's work!",
      subtext: "Grab me or let me guide you through the page.",
      emoji: "🤖",
    };

    const timer = setTimeout(() => {
      setTransientState("WAVING", 2000, "IDLE");
      showSpeech(routeMsg, 12000);
      lastActivityRef.current = Date.now();
    }, 150);

    return () => clearTimeout(timer);
  }, [pathname, setTransientState, showSpeech]);

  // Natural Blinking Loop (every 3.5 to 6.5s)
  useEffect(() => {
    if (prefersReducedMotion) return;
    let blinkTimeout: NodeJS.Timeout | null = null;

    const scheduleNextBlink = () => {
      const delay = Math.random() * 3000 + 3500;
      blinkTimeout = setTimeout(() => {
        if (!stateLockRef.current && !isDragging && (state === "IDLE" || state === "WATCHING" || state === "STANDING" || state === "SITTING")) {
          const prevState = state;
          setState("BLINKING");
          setIsOverlayActive(true);
          setTimeout(() => {
            if (!stateLockRef.current && !isDragging) {
              setState(prevState);
              setIsOverlayActive(prevState !== "IDLE");
            }
          }, 150);
        }
        scheduleNextBlink();
      }, delay);
    };

    scheduleNextBlink();
    return () => {
      if (blinkTimeout) clearTimeout(blinkTimeout);
    };
  }, [prefersReducedMotion, state, isDragging]);

  // Inactivity Sleep Detection (after 28s)
  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      const idleTime = Date.now() - lastActivityRef.current;
      if (idleTime > 28000 && !isSleepingRef.current && !stateLockRef.current && !isDragging) {
        isSleepingRef.current = true;
        setState("SLEEPING");
        setIsOverlayActive(true);
        showSpeech({ text: "Entering sleep mode...", subtext: "Zzz... Click or drag to wake me!", emoji: "💤" }, 3500);

        const now = Date.now();
        setParticles((p) => [
          ...p,
          {
            id: now,
            x: 20,
            targetX: 35,
            y: -10,
            scale: 0.8,
            type: "sleep_z",
          },
        ]);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [prefersReducedMotion, isDragging, showSpeech]);

  // Wake up handler
  const wakeUp = useCallback(() => {
    lastActivityRef.current = Date.now();
    if (isSleepingRef.current) {
      isSleepingRef.current = false;
      setTransientState("SURPRISED", 800, "WAVING");
      showSpeech({ text: "I'm awake and ready to explore!", emoji: "⚡" }, 2800);
    }
  }, [setTransientState, showSpeech]);

  // Scan current page for candidate landing surfaces
  const scanLandingSurfaces = useCallback((): LandingSurface[] => {
    if (typeof window === "undefined") return [];
    const surfaces: LandingSurface[] = [];

    // Query candidate project cards, article blocks, and content containers
    const candidates = document.querySelectorAll(
      "article, [data-mascot-surface], [data-work-card], .group:has(h3), section:not(#hero)"
    );

    candidates.forEach((el, index) => {
      const rect = el.getBoundingClientRect();
      // Must be rendered and have a usable bounding box in view
      if (rect.width > 220 && rect.height > 120 && rect.top > -300 && rect.top < window.innerHeight + 200) {
        const title = el.querySelector("h2, h3, h4")?.textContent?.trim().slice(0, 30);
        surfaces.push({
          id: `surface-${index}`,
          name: title || `Card ${index + 1}`,
          type: "card",
          x: rect.left,
          y: rect.top,
          width: rect.width,
          height: rect.height,
          // Safe perch point: right side top edge of card
          anchorX: Math.max(rect.left + 20, rect.right - 145),
          anchorY: rect.top - 68,
          element: el as HTMLElement,
        });
      }
    });

    return surfaces;
  }, []);

  // Smooth curved flight interpolation from current coords to target coords
  const flyToCoords = useCallback(
    (
      targetX: number,
      targetY: number,
      endState: MascotState = "SITTING",
      onComplete?: () => void
    ) => {
      if (prefersReducedMotion) {
        setMascotCoords({ x: targetX, y: targetY });
        setState(endState);
        if (onComplete) onComplete();
        return;
      }

      wakeUp();
      stateLockRef.current = true;
      setState("FLYING");
      setIsOverlayActive(true);

      const startX = mascotCoords.x;
      const startY = mascotCoords.y;
      const startTime = performance.now();
      const distance = Math.hypot(targetX - startX, targetY - startY);
      const duration = Math.max(700, Math.min(1800, distance * 1.5));

      // Peak arc height for curved trajectory
      const arcHeight = Math.min(120, distance * 0.25);

      const step = (now: number) => {
        const elapsed = now - startTime;
        const rawProgress = Math.min(1, elapsed / duration);
        // Smooth easeInOutCubic
        const progress =
          rawProgress < 0.5
            ? 4 * rawProgress * rawProgress * rawProgress
            : 1 - Math.pow(-2 * rawProgress + 2, 3) / 2;

        // Quadratic Bezier arc
        const currentX = startX + (targetX - startX) * progress;
        const currentY =
          startY +
          (targetY - startY) * progress -
          Math.sin(progress * Math.PI) * arcHeight;

        setMascotCoords({ x: currentX, y: currentY });

        // Spawn trailing cyan thruster energy particles
        if (Math.random() > 0.35) {
          setThrusterParticles((tp) => [
            ...tp.slice(-12),
            {
              id: Math.random(),
              x: currentX + 60,
              y: currentY + 110,
              vx: (Math.random() - 0.5) * 4,
              vy: Math.random() * 4 + 2,
              color: Math.random() > 0.5 ? "#1677F2" : "#CEFF1A",
              life: 1,
              size: Math.random() * 5 + 3,
            },
          ]);
        }

        if (rawProgress < 1) {
          flightRafRef.current = requestAnimationFrame(step);
        } else {
          // Flight arrived: Play Landing squash bounce
          setMascotCoords({ x: targetX, y: targetY });
          setState("LANDING");
          setTimeout(() => {
            stateLockRef.current = false;
            setState(endState);
            setIsOverlayActive(endState !== "IDLE");
            if (onComplete) onComplete();
          }, 380);
        }
      };

      if (flightRafRef.current) cancelAnimationFrame(flightRafRef.current);
      flightRafRef.current = requestAnimationFrame(step);
    },
    [mascotCoords, prefersReducedMotion, wakeUp]
  );

  // Return home action
  const returnHome = useCallback(() => {
    const home = calculateHomeCoords();
    setIsHomePosition(true);
    setCurrentSurface(null);
    flyToCoords(home.x, home.y, "IDLE", () => {
      showSpeech({ text: "Back home and resting!", emoji: "🏠" }, 2500);
    });
  }, [calculateHomeCoords, flyToCoords, showSpeech]);

  // Physical Actions: Wave, Walk, Sit, Jump
  const performWave = useCallback(() => {
    wakeUp();
    if (isDragging || isActionLockedRef.current) return;
    if (actionLockTimerRef.current) clearTimeout(actionLockTimerRef.current);
    if (transientTimerRef.current) clearTimeout(transientTimerRef.current);
    isActionLockedRef.current = true;
    setIsActionLocked(true);
    stateLockRef.current = true;
    setState("WAVING");
    setIsOverlayActive(true);

    actionLockTimerRef.current = setTimeout(() => {
      isActionLockedRef.current = false;
      setIsActionLocked(false);
      stateLockRef.current = false;
      setState(currentSurface ? "SITTING" : "IDLE");
      setIsOverlayActive(false);
    }, 650);
  }, [wakeUp, isDragging, currentSurface]);

  // Smooth walking locomotion between coordinates
  const walkToCoords = useCallback(
    (
      targetX: number,
      targetY: number,
      endState: MascotState = "STANDING",
      onComplete?: () => void
    ) => {
      if (prefersReducedMotion) {
        setMascotCoords({ x: targetX, y: targetY });
        setState(endState);
        if (onComplete) onComplete();
        return;
      }

      wakeUp();
      stateLockRef.current = true;
      setState("WALKING");
      setIsOverlayActive(true);

      const startX = mascotCoordsRef.current.x;
      const startY = mascotCoordsRef.current.y;
      const startTime = performance.now();
      const distance = Math.hypot(targetX - startX, targetY - startY);
      const duration = Math.max(1000, Math.min(2600, distance * 2.5));

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        // Smooth easeInOutQuad
        const ease =
          progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;

        const currentX = startX + (targetX - startX) * ease;
        const currentY = startY + (targetY - startY) * ease;

        setMascotCoords({ x: currentX, y: currentY });

        // Update eyes to look in walking direction
        const dir = targetX >= startX ? 1 : -1;
        setLookDirection({ x: dir * 0.7, y: 0 });

        if (progress < 1) {
          flightRafRef.current = requestAnimationFrame(step);
        } else {
          setMascotCoords({ x: targetX, y: targetY });
          stateLockRef.current = false;
          setState(endState);
          setIsOverlayActive(endState !== "IDLE" && endState !== "STANDING");
          setLookDirection({ x: 0, y: 0 });
          if (onComplete) onComplete();
        }
      };

      if (flightRafRef.current) cancelAnimationFrame(flightRafRef.current);
      flightRafRef.current = requestAnimationFrame(step);
    },
    [prefersReducedMotion, wakeUp]
  );

  const performWalk = useCallback(
    (distance = 70) => {
      wakeUp();
      if (stateLockRef.current || isDragging) return;
      const currentX = mascotCoordsRef.current.x;
      const currentY = mascotCoordsRef.current.y;
      walkToCoords(currentX + distance, currentY, currentSurface ? "SITTING" : "STANDING");
    },
    [wakeUp, isDragging, walkToCoords, currentSurface]
  );

  // Smooth hover ending handler: restores hands down resting posture
  const handleHoverEnd = useCallback(() => {
    setIsHovered(false);
    if (isActionLockedRef.current) return; // Action lock protects active jump or wave animations
    if (!stateLockRef.current && state === "WAVING") {
      setState(currentSurface ? "SITTING" : "IDLE");
      setIsOverlayActive(false);
    }
  }, [state, currentSurface]);

  // Click-to-Jump Physics: 650ms animation lock prevents cursor-tracking overwrites
  const performJump = useCallback(() => {
    wakeUp();
    if (isDragging) return;
    if (actionLockTimerRef.current) clearTimeout(actionLockTimerRef.current);
    if (transientTimerRef.current) clearTimeout(transientTimerRef.current);
    isActionLockedRef.current = true;
    setIsActionLocked(true);
    stateLockRef.current = true;
    setState("JUMPING");
    setIsOverlayActive(true);

    actionLockTimerRef.current = setTimeout(() => {
      isActionLockedRef.current = false;
      setIsActionLocked(false);
      stateLockRef.current = false;
      setState(currentSurface ? "SITTING" : "IDLE");
      setIsOverlayActive(false);
    }, 650);
  }, [wakeUp, isDragging, currentSurface]);

  // Click Engine (Single Click = Immediate 3-stage Physics Jump & Heart, Double = Wave/!, Triple = Combo)
  const handleMascotClick = useCallback(() => {
    wakeUp();
    clickCountRef.current += 1;

    // Immediately trigger JUMPING state on single click for responsive foot push-off
    if (clickCountRef.current === 1) {
      performJump();
      const now = Date.now();
      setParticles((p) => [
        ...p,
        {
          id: now,
          x: 25,
          targetX: 35,
          y: -25,
          scale: 1,
          type: "heart",
        },
      ]);
    }

    if (clickTimerRef.current) clearTimeout(clickTimerRef.current);

    clickTimerRef.current = setTimeout(() => {
      const count = clickCountRef.current;
      clickCountRef.current = 0;

      if (count === 2) {
        // Double Click: Lively Waving & Exclamation
        performWave();
        const now = Date.now();
        setParticles((p) => [
          ...p.filter((item) => item.type !== "heart"),
          {
            id: now,
            x: 20,
            targetX: 25,
            y: -30,
            scale: 1.1,
            type: "exclamation",
          },
        ]);
      } else if (count >= 3) {
        // Rapid 3+ Clicks: SUPER CHARGED combo celebration!
        setState("CELEBRATING");
        setIsOverlayActive(true);
        showSpeech({ text: "SUPER CHARGED! 🚀", subtext: "Maximum energy unlocked!", emoji: "⚡" }, 4000);

        const now = Date.now();
        setParticles((p) => [
          ...p,
          { id: now + 1, x: -15, targetX: -30, y: -35, scale: 1.2, type: "sparkle" },
          { id: now + 2, x: 25, targetX: 45, y: -45, scale: 1.3, type: "sparkle" },
          { id: now + 3, x: 5, targetX: 10, y: -50, scale: 1.1, type: "heart" },
        ]);

        setTimeout(() => {
          setState(currentSurface ? "SITTING" : "IDLE");
          setIsOverlayActive(false);
        }, 2200);
      }
    }, 280);
  }, [wakeUp, performJump, performWave, currentSurface, showSpeech]);

  // Debounced explicit click dispatcher for pointerup events (if dragDistance < 4px)
  const triggerExplicitClick = useCallback(() => {
    const now = Date.now();
    if (now - lastClickTimeRef.current < 250) return;
    lastClickTimeRef.current = now;
    handleMascotClick();
  }, [handleMascotClick]);

  // Drag and Drop Engine
  const startDrag = useCallback(
    (clientX: number, clientY: number) => {
      wakeUp();
      isPointerDownRef.current = true;
      hasMovedRef.current = false;
      dragStartRef.current = {
        pointerX: clientX,
        pointerY: clientY,
        mascotX: mascotCoordsRef.current.x,
        mascotY: mascotCoordsRef.current.y,
      };

      dragVelocityRef.current = {
        vx: 0,
        vy: 0,
        lastX: clientX,
        lastY: clientY,
        lastTime: performance.now(),
      };
    },
    [wakeUp]
  );

  const updateDrag = useCallback(
    (clientX: number, clientY: number) => {
      if (!isPointerDownRef.current) return;

      const dx = clientX - dragStartRef.current.pointerX;
      const dy = clientY - dragStartRef.current.pointerY;
      const distance = Math.hypot(dx, dy);

      // Only engage drag mode once 4px threshold is exceeded
      if (!hasMovedRef.current && distance >= 4) {
        hasMovedRef.current = true;
        setIsDragging(true);
        setIsHomePosition(false);
        setState("PICKED_UP");
        setIsOverlayActive(true);
        stateLockRef.current = true;
      }

      if (!hasMovedRef.current) return;

      const now = performance.now();
      const dt = Math.max(1, now - dragVelocityRef.current.lastTime);
      const vx = ((clientX - dragVelocityRef.current.lastX) / dt) * 16;
      const vy = ((clientY - dragVelocityRef.current.lastY) / dt) * 16;

      dragVelocityRef.current = {
        vx,
        vy,
        lastX: clientX,
        lastY: clientY,
        lastTime: now,
      };

      setMascotCoords({
        x: dragStartRef.current.mascotX + dx,
        y: dragStartRef.current.mascotY + dy,
      });

      // Update eyes to look in movement direction
      setLookDirection({
        x: Math.max(-1, Math.min(1, vx * 0.15)),
        y: Math.max(-1, Math.min(1, vy * 0.15)),
      });
    },
    []
  );

  const endDrag = useCallback(
    (clientX: number, clientY: number) => {
      if (!isPointerDownRef.current) return;
      isPointerDownRef.current = false;

      const dx = clientX - dragStartRef.current.pointerX;
      const dy = clientY - dragStartRef.current.pointerY;
      const dragDistance = Math.hypot(dx, dy);

      // Ensure pointer/drag event handlers do not swallow click events: if dragDistance < 4px, fire click handler explicitly
      if (!hasMovedRef.current || dragDistance < 4) {
        setIsDragging(false);
        hasMovedRef.current = false;
        triggerExplicitClick();
        return;
      }

      setIsDragging(false);
      hasMovedRef.current = false;

      // Check for landing surface snap
      const surfaces = scanLandingSurfaces();
      let snappedSurface: LandingSurface | null = null;
      let minDistance = 140; // snap proximity threshold

      surfaces.forEach((s) => {
        const edgeX = Math.max(s.x, Math.min(s.x + s.width, clientX));
        const edgeY = s.y;
        const dist = Math.hypot(clientX - edgeX, clientY - edgeY);
        if (dist < minDistance) {
          minDistance = dist;
          snappedSurface = s;
        }
      });

      if (snappedSurface) {
        // Snap to surface with Landing animation
        const s = snappedSurface as LandingSurface;
        setCurrentSurface(s);
        setMascotCoords({ x: s.anchorX, y: s.anchorY });
        setState("LANDING");
        showSpeech({ text: `Perched on ${s.name}!`, emoji: "✨" }, 3000);

        setTimeout(() => {
          stateLockRef.current = false;
          setState("SITTING_SWINGING_LEGS");
          setIsOverlayActive(true);
        }, 400);
      } else {
        // Hover at released position
        setCurrentSurface(null);
        setState("LANDING");
        setTimeout(() => {
          stateLockRef.current = false;
          setState("IDLE");
          setIsOverlayActive(false);
        }, 350);
      }
    },
    [scanLandingSurfaces, showSpeech]
  );

  // Autonomous Website Exploration Cycle (every 16 to 26 seconds)
  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      if (isSleepingRef.current || stateLockRef.current || isHovered || isDragging) return;

      const randomRoll = Math.random();

      // 1. Roll for surface exploration: walking locomotion when navigating between coordinates
      if (randomRoll > 0.55) {
        const surfaces = scanLandingSurfaces();
        if (surfaces.length > 0) {
          const target = surfaces[Math.floor(Math.random() * surfaces.length)];
          setIsHomePosition(false);
          setCurrentSurface(target);
          walkToCoords(target.anchorX, target.anchorY, "STANDING", () => {
            showSpeech({ text: `Exploring ${target.name}!`, emoji: "👀" }, 3500);
          });
          return;
        }
      }

      // 2. Roll for walking patrol
      if (randomRoll > 0.35) {
        const dir = Math.random() > 0.5 ? 55 : -55;
        performWalk(dir);
        return;
      }

      // 3. Roll for waving
      if (randomRoll > 0.18) {
        performWave();
        return;
      }

      // 4. Default curious inquiry
      setTransientState("CURIOUS", 1400);
    }, 20000);

    return () => clearInterval(interval);
  }, [
    prefersReducedMotion,
    isHovered,
    isDragging,
    scanLandingSurfaces,
    walkToCoords,
    performWalk,
    performWave,
    setTransientState,
    showSpeech,
  ]);



  // Eye look tracking from pointer
  const updatePointerLook = useCallback(
    (clientX: number, clientY: number, rect: DOMRect) => {
      if (isSleepingRef.current || isActionLockedRef.current) return;
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = clientX - centerX;
      const dy = clientY - centerY;
      const distance = Math.hypot(dx, dy);

      if (distance < 450) {
        setLookDirection({
          x: Math.max(-1, Math.min(1, dx / 220)),
          y: Math.max(-1, Math.min(1, dy / 220)),
        });
      } else {
        setLookDirection({ x: 0, y: 0 });
      }
    },
    []
  );

  // Clean up particles
  useEffect(() => {
    if (particles.length === 0) return;
    const timer = setTimeout(() => {
      setParticles([]);
    }, 1900);
    return () => clearTimeout(timer);
  }, [particles]);

  // Clean up thrusters
  useEffect(() => {
    if (thrusterParticles.length === 0) return;
    const timer = setTimeout(() => {
      setThrusterParticles([]);
    }, 450);
    return () => clearTimeout(timer);
  }, [thrusterParticles]);

  return {
    state,
    mascotCoords,
    isInitialized,
    isHomePosition,
    currentSurface,
    isDragging,
    particles,
    thrusterParticles,
    speechMessage,
    lookDirection,
    isOverlayActive,
    isHovered,
    setIsHovered,
    startDrag,
    updateDrag,
    endDrag,
    returnHome,
    performWave,
    performWalk,
    walkToCoords,
    performJump,
    flyToCoords,
    handleHeadHover: performWave,
    handleBodyHover: performWave,
    handleHoverEnd,
    handleMascotClick,
    triggerExplicitClick,
    isActionLocked,
    updatePointerLook,
    dismissSpeech,
    wakeUp,
  };
}
