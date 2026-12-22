/** A short title and the sentence or two under it. */
export type GuideBlock = [title: string, text: string];

/**
 * The illustrated explanation under a tool. Block order matches the drawings
 * in components/tools/guide/tool-scenes.tsx: three cards, then the real-life
 * example, then the thing worth knowing before you start.
 */
export interface ToolGuideText {
  heading: string;
  lead: string;
  cards: [GuideBlock, GuideBlock, GuideBlock];
  example: GuideBlock;
  note: GuideBlock;
  steps: [string, string, string];
}

export interface GuideLabels {
  example: string;
  note: string;
  steps: string;
  privacyTitle: string;
  privacyText: string;
  article: string;
  articleButton: string;
  tryTool: string;
}

export interface GuideContent {
  labels: GuideLabels;
  tools: Record<string, ToolGuideText>;
}
