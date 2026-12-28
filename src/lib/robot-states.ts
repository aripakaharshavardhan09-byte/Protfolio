export type RobotState =
  | "idle"
  | "greeting"
  | "happy"
  | "thinking"
  | "surprised"
  | "curious"
  | "thumbsUp"
  | "laughing"
  | "victory"
  | "sleeping"
  | "wakeUp"
  | "scanning";

export const ROBOT_SECTION_STATE: Record<string, { state: RobotState; label: string }> = {
  home: { state: "greeting", label: "Welcome" },
  about: { state: "curious", label: "Curious" },
  skills: { state: "scanning", label: "Scanning skills" },
  experience: { state: "thumbsUp", label: "Verified work" },
  education: { state: "thinking", label: "Learning" },
  projects: { state: "victory", label: "Showcasing" },
  contact: { state: "greeting", label: "Let's connect" },
};

export const INTERACTION_CYCLE: Array<{ state: RobotState; label: string }> = [
  { state: "happy", label: "Hi there!" },
  { state: "surprised", label: "Whoa!" },
  { state: "laughing", label: "Haha!" },
  { state: "thumbsUp", label: "Approved" },
  { state: "victory", label: "Woohoo!" },
  { state: "thinking", label: "Hmm..." },
  { state: "greeting", label: "Hello!" },
];
