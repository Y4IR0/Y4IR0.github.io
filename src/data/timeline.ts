export type MilestoneType = 'education' | 'project' | 'career' | 'milestone';

export interface Milestone {
  /** ISO date. Only the month is shown. */
  date: string;
  title: string;
  type: MilestoneType;
  body: string;
  meta?: string;
  /** Optional project slug; renders a link to the project page. */
  project?: string;
}

export const typeLabels: Record<MilestoneType, string> = {
  education: 'Education',
  project: 'Project',
  career: 'Career',
  milestone: 'Milestone',
};

export const timeline: Milestone[] = [
  {
    date: '2016-01-01',
    title: 'Started making games',
    type: 'milestone',
    body: 'First experiments in Roblox Studio and Lua, around age 10.',
  },
  {
    date: '2023-06-01',
    title: 'Finished secondary school',
    type: 'education',
    body: 'Chose game development over a purely technical study.',
  },
  {
    date: '2024-09-01',
    title: 'Started CMGT at Saxion',
    type: 'education',
    body: 'Creative Media & Game Technologies in Enschede.',
    meta: 'Saxion',
  },
  {
    date: '2024-11-01',
    title: 'Star™Cooking',
    type: 'project',
    body: 'My first multi-week team project. Built almost all of the UI and the recipe billboard.',
    project: 'star-cooking',
  },
  {
    date: '2025-05-01',
    title: 'Get Me Out',
    type: 'project',
    body: 'A mobile puzzle game with multiplayer. Built puzzles, movement, guards and UI.',
    project: 'get-me-out',
  },
  {
    date: '2025-11-01',
    title: 'Fish Trash',
    type: 'project',
    body: 'Company-pitch project. Built the data-driven shop and encyclopedia.',
    project: 'fish-trash',
  },
  {
    date: '2026-02-01',
    title: 'FFT Ocean',
    type: 'project',
    body: 'Real-time ocean from an FFT wave spectrum. Still in progress.',
    project: 'fft-ocean',
  },
];
