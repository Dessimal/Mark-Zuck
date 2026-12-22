import scenes from './scriptData.json';
export const FPS = 30;
export const WORDS_PER_MINUTE = 145;
export const SECONDS_PER_WORD = 60 / WORDS_PER_MINUTE;
export const TRANSITION_FRAMES = 18;
export type SceneData = { id: string; title: string; paragraphs: string[] };
export type Beat = { text: string; duration: number; start: number };
export type TimedScene = SceneData & { beats: Beat[]; duration: number; start: number };
const countWords = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
export const TIMING: TimedScene[] = (scenes as SceneData[]).map((scene) => {
  const beats: Beat[] = [];
  let cursor = 0;
  scene.paragraphs.forEach((text) => {
    const words = countWords(text);
    const duration = Math.max(36, Math.ceil(words * SECONDS_PER_WORD * FPS));
    beats.push({ text, duration, start: cursor });
    cursor += duration;
  });
  return { ...scene, beats, duration: cursor, start: 0 };
}).reduce((acc, scene, index) => {
  const prior = acc[index - 1];
  scene.start = prior ? prior.start + prior.duration - TRANSITION_FRAMES : 0;
  acc.push(scene);
  return acc;
}, [] as TimedScene[]);
export const getTotalDuration = () => {
  const last = TIMING[TIMING.length - 1];
  return last.start + last.duration;
};
