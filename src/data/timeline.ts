export type MilestoneType = 'education' | 'project' | 'career' | 'milestone';

export interface Milestone {
  /** ISO date, or year-only as `YYYY-01-01`. Update these with real dates. */
  date: string;
  title: string;
  type: MilestoneType;
  body: string;
  meta?: string;
}

export const typeLabels: Record<MilestoneType, string> = {
  education: 'Education',
  project: 'Project',
  career: 'Career',
  milestone: 'Milestone',
};

export const timeline: Milestone[] = [
  {
    date: '2018-03-01',
    title: 'First lines of Lua in Roblox Studio',
    type: 'project',
    body: 'Started building small obbies and scripted mechanics in Roblox Studio. This is where the interest in systems, not just visuals, began.',
    meta: 'Roblox Studio / Lua',
  },
  {
    date: '2021-06-01',
    title: 'Shipping Roblox experiences',
    type: 'project',
    body: 'Moved from experiments to playable experiences with other people: combat loops, progression, and the first taste of balancing player feedback against scope.',
    meta: 'Roblox / Luau / Game design',
  },
  {
    date: '2023-06-01',
    title: 'Finished secondary school',
    type: 'education',
    body: 'Completed secondary education and chose game development over a purely technical study, because the design side kept pulling me back.',
  },
  {
    date: '2024-09-01',
    title: 'Started CMGT at Saxion',
    type: 'education',
    body: 'Enrolled in Creative Media & Game Technologies in Enschede. Focused on programming, prototyping and the moment a mechanic finally feels right.',
    meta: 'Saxion / Enschede',
  },
  {
    date: '2025-04-01',
    title: 'First team project and game jam',
    type: 'milestone',
    body: 'Built and shipped under a deadline with a multidisciplinary team. Learned more about scoping, handoff and playtesting than any solo project had taught me.',
  },
  {
    date: '2026-01-01',
    title: 'Rebuilt the portfolio',
    type: 'career',
    body: 'Replaced the old self-hosted site with a statically generated portfolio on GitHub Pages, with real project write-ups and a devlog.',
    meta: 'Astro / GitHub Pages',
  },
];
