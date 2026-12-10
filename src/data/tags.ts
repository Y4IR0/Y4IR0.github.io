export interface TagColor {
  bg: string;
  text: string;
  border: string;
  dot: string;
}

const palette: Record<string, TagColor> = {
  Programming: { bg: '#0d2c2f', text: '#8be6db', border: '#1e585b', dot: '#4fd1c5' },
  Design: { bg: '#331a16', text: '#ffb3a0', border: '#6b342a', dot: '#ff6b4a' },
  Shaders: { bg: '#241a36', text: '#d8c2ff', border: '#4c3a6e', dot: '#b18cff' },
  Technical: { bg: '#172338', text: '#b3ccff', border: '#34517f', dot: '#7aa2ff' },
  Study: { bg: '#2b2614', text: '#ffe08a', border: '#5d5320', dot: '#ffc857' },
  Devlog: { bg: '#211f2b', text: '#cfc7e8', border: '#423c58', dot: '#a99cd8' },
  Meta: { bg: '#1b2a23', text: '#a9e5b8', border: '#365a45', dot: '#7ad18f' },
  Astro: { bg: '#2b1a29', text: '#f0b6e0', border: '#5c3554', dot: '#e58ac9' },
  Systems: { bg: '#0f2a24', text: '#9fe0c6', border: '#255546', dot: '#63d1a4' },
  UI: { bg: '#291f2f', text: '#e2bdf0', border: '#523e5d', dot: '#c98ce0' },
  Audio: { bg: '#1c2238', text: '#b9c8ff', border: '#39436b', dot: '#8fa8ff' },
  Game: { bg: '#2b2114', text: '#f0cf9a', border: '#5a4726', dot: '#e0b06a' },
  Jam: { bg: '#2a1a1d', text: '#ffb0b8', border: '#5c3339', dot: '#ff8895' },
};

const fallback = (tag: string): TagColor => {
  let hash = 0;
  for (const char of tag) hash = (hash * 31 + char.charCodeAt(0)) % 360;

  return {
    bg: `hsl(${hash} 32% 15%)`,
    text: `hsl(${hash} 75% 82%)`,
    border: `hsl(${hash} 32% 30%)`,
    dot: `hsl(${hash} 75% 65%)`,
  };
};

export const tagColor = (tag: string): TagColor => palette[tag] ?? fallback(tag);

export const tagStyle = (tag: string): string => {
  const color = tagColor(tag);
  return `--tag-bg:${color.bg};--tag-text:${color.text};--tag-border:${color.border};--tag-dot:${color.dot}`;
};
