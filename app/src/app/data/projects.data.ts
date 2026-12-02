export interface ProjectEntry {
  statusLabel: string;
  heading: string;
  description: string;
  tags: string[];
  linkHref: string;
  repoHref?: string;
  routerLink: string;
  external: boolean;
  imageSide: 'left' | 'right';
  variant: 'dark' | 'light';
  previewUrl: string;
  ctaLabel: string;
  screenshotCaption: string;
  imageSrc?: string;
}

export const PROJECT_ENTRIES: ProjectEntry[] = [
  {
    statusLabel: 'IN BUILD · EXTERNAL SITE',
    heading: 'Digital Dust Library',
    description:
      'A multi-author blog and magazine platform I designed and built end to end — covering tech, psychology, sociology and management. A real full-stack system: a SvelteKit public blog, a React admin panel with editorial review workflows, and a .NET 10 API behind both.',
    tags: ['SvelteKit', 'React', '.NET 10', 'PostgreSQL'],
    linkHref: 'https://digitaldustlibrary.com',
    repoHref: 'https://github.com/hayk0505/DigitalDustLibrary',
    routerLink: '',
    external: true,
    imageSide: 'right',
    variant: 'dark',
    previewUrl: 'digitaldustlibrary.com',
    ctaLabel: 'Visit live site',
    screenshotCaption: '[ screenshot — DigitalDustLibrary blog + admin ]',
    imageSrc: '/assets/DDL-image.png',
  },
  {
    statusLabel: 'LIVE DEMO · CASE STUDY',
    heading: 'EU Deepfake Toolkit',
    description:
      'A multimodal deepfake-detection toolkit developed as part of my Master\'s thesis — analysing video, audio and image signals together to flag manipulated media. Includes a live, interactive demo you can run in the browser.',
    tags: ['AI/ML', 'Multimodal Detection', 'Research'],
    linkHref: 'https://github.com/hayk0505/eu-deepfake-toolkit',
    routerLink: '',
    external: true,
    imageSide: 'left',
    variant: 'light',
    previewUrl: 'haykbaroyan.com/projects/eu-deepfake',
    ctaLabel: 'Read case study & run demo',
    screenshotCaption: '[ screenshot — live detection demo ]',
    imageSrc: '/assets/eu-deepfake-detection-image.png',
  },
  {
    statusLabel: 'RELEASED · OPEN SOURCE',
    heading: 'PlainStart',
    description:
      'A plain, fast Start menu for Windows 11 in the classic Windows 10 style — a rail of shortcuts, every app from A to Z and pinned tiles in named groups and pages. It opens with the Win key or the Start button, on any taskbar edge, and runs as one normal program: no admin rights, no driver or service, nothing injected into Explorer, no network access. Open source under MIT.',
    tags: ['C#', 'WPF', '.NET 10', 'xUnit'],
    linkHref: 'https://github.com/hayk0505/PlainStart/releases/latest',
    repoHref: 'https://github.com/hayk0505/PlainStart',
    routerLink: '',
    external: true,
    imageSide: 'right',
    variant: 'dark',
    previewUrl: 'github.com/hayk0505/PlainStart',
    ctaLabel: 'Download for Windows',
    screenshotCaption: '[ screenshot — PlainStart Start menu ]',
    imageSrc: '/assets/PlainStart-image.png',
  },
];
