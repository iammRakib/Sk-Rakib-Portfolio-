import { LabExperiment } from "@/lib/types";

export const labExperiments: LabExperiment[] = [
  {
    id: "algo-visualizer",
    title: "Algorithmic State Machine",
    tag: "Data Structures & Java Algorithms",
    description:
      "Interactive step-through visualization of binary search, quicksort partitioning, and pointer mechanics.",
    status: "Interactive",
  },
  {
    id: "spring-physics",
    title: "Spring Vector Field",
    tag: "Creative Coding & Canvas",
    description:
      "A high-framerate 2D particle simulation reacting to pointer velocity, damping, and spring tension.",
    status: "Interactive",
  },
  {
    id: "aes-cipher",
    title: "AES-256-GCM Visualizer",
    tag: "Defensive Security & Cryptography",
    description:
      "Interactive breakdown of token encryption at rest: initialization vectors (IV), ciphertexts, and HMAC auth tags.",
    status: "Interactive",
  },
];

