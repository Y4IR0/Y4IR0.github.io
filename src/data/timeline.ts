export type MilestoneType = 'education' | 'project' | 'career' | 'milestone';

export interface Milestone {
  /** ISO start date. Only the month is shown unless showMonth is false. */
  date: string;
  /** Optional ISO end date for a range. */
  endDate?: string;
  /** Set false for year-only entries such as 2017. */
  showMonth?: boolean;
  title: string;
  type: MilestoneType;
  body: string;
  meta?: string;
  project?: string;
}

export const timeline: Milestone[] = [
  {
    date: '2017-01-01',
    showMonth: false,
    title: 'Started making games',
    type: 'milestone',
    body: 'First experiments in Roblox Studio and Lua, around age 10.',
  },
  {
    date: '2024-01-01',
    showMonth: false,
    title: 'Finished secondary education',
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
    date: '2025-01-01',
    title: 'Star™Cooking',
    type: 'project',
    body: 'My first multi-week team project. Built almost all of the UI and the recipe billboard.',
    project: 'star-cooking',
  },
  {
    date: '2026-06-01',
    endDate: '2026-07-31',
    title: 'The Last Witch Trial',
    type: 'project',
    body: '',
    project: 'the-last-witch-trial',
  },
  {
    date: '2026-07-01',
    title: 'Get Me Out',
    type: 'project',
    body: 'A mobile puzzle game with multiplayer. Built puzzles, movement, guards and UI.',
    project: 'get-me-out',
  },
  {
    date: '2026-09-01',
    title: 'Fish Trash',
    type: 'project',
    body: 'Company-pitch project. Built the data-driven shop and encyclopedia.',
    project: 'fish-trash',
  },
  {
    date: '2026-10-01',
    endDate: '2027-01-31',
    title: 'FFT Ocean',
    type: 'project',
    body: 'Real-time ocean using the Philips spectrum and FFT, with foam, buoyancy and boat wakes.',
    project: 'fft-ocean',
  },
];
