export interface ProjectTheme {
  bg: string;
  surface: string;
  surface2: string;
  fg: string;
  muted: string;
  accent: string;
  line: string;
  lineStrong: string;
}

const themes: Record<string, ProjectTheme> = {
  'fish-trash': {
    bg: '#2e4886',
    surface: '#263c70',
    surface2: '#355290',
    fg: '#ffffff',
    muted: '#c9def5',
    accent: '#8ac5f5',
    line: '#4b68a5',
    lineStrong: '#6f8ec9',
  },
  'get-me-out': {
    bg: '#152329',
    surface: '#1c2f36',
    surface2: '#243b43',
    fg: '#d8e2e4',
    muted: '#98bac3',
    accent: '#f48686',
    line: '#2f464d',
    lineStrong: '#46646c',
  },
  'star-cooking': {
    bg: '#17152c',
    surface: '#1f1c3a',
    surface2: '#282447',
    fg: '#ffffff',
    muted: '#a4c2ff',
    accent: '#5b93fa',
    line: '#343052',
    lineStrong: '#4f4879',
  },
  'the-last-witch-trial': {
    bg: '#0e4600',
    surface: '#123f05',
    surface2: '#1b540b',
    fg: '#fff4e5',
    muted: '#cfe6c2',
    accent: '#63c64d',
    line: '#2f6b24',
    lineStrong: '#4a8f3a',
  },
};

export const projectTheme = (slug: string): ProjectTheme | undefined => themes[slug];

export const themeStyle = (slug: string): string | undefined => {
  const theme = projectTheme(slug);
  if (!theme) return undefined;

  return [
    `--color-bg:${theme.bg}`,
    `--color-surface:${theme.surface}`,
    `--color-surface-2:${theme.surface2}`,
    `--color-fg:${theme.fg}`,
    `--color-muted:${theme.muted}`,
    `--color-dim:${theme.muted}`,
    `--color-accent:${theme.accent}`,
    `--color-sea:${theme.accent}`,
    `--color-line:${theme.line}`,
    `--color-line-strong:${theme.lineStrong}`,
  ].join(';');
};
