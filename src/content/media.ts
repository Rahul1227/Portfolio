/** Add approved project recordings here. Empty entries do not render an empty player. */
export type ProjectMedia = {
  video?: { src: string; poster: string; captions: string; transcript: string; title: string };
  screenshots?: { src: string; alt: string; width: number; height: number }[];
};
export const projectMedia: Record<string, ProjectMedia> = {};
