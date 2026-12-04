import { mkdirSync, writeFileSync } from "node:fs";

// A one-star review of the owner's work-from-home setup, in the voice of the house cat.
const line = "One star: he sits in my chair talking to the glowing rectangle, and the lap I rent with headbutts is closed for 'meetings'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
