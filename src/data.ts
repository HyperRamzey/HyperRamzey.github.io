export interface ScriptDef {
  id: string;
  title: string;
  heading: string;
  description: string;
  changelogKey?: string;
  images?: string[];
}

export const SCRIPT_URL =
  "loadstring(game:HttpGet('https://raw.githubusercontent.com/Susibaka2754/apilatest/refs/heads/main/admhub-ou.lua'))()";

export function generateRandomLoadstring(): string {
  return SCRIPT_URL;
}

export const SCRIPTS: ScriptDef[] = [
  {
    id: 'auto-farm',
    title: 'Eclipse Hub - Adopt Me Autofarm',
    heading: 'eclipse hub - adopt me autofarm',
    description:
      "This script for Adopt Me will automatically farm for you, collecting cash and helping you get your dream pets faster than ever before. It's safe, efficient, and easy to use.",
    changelogKey: 'autofarm',
    images: [
      'scripts/eclipse-autofarm-1.webp',
      'scripts/eclipse-autofarm-2.webp',
      'scripts/yt-eclipse-hub-video.webp',
    ],
  },
  {
    id: 'pet-spawner-visual',
    title: 'Adopt Me - Pet Spawner (Visual)',
    heading: 'adopt me - pet spawner',
    description: 'Spawn and customise pets visually – no serverside.',
    changelogKey: 'pet-spawner',
    images: [
      'scripts/yt-pet-spawner-halloween.webp',
      'scripts/yt-pet-spawner-july.webp',
      'scripts/pet-spawner-1.webp',
    ],
  },
  {
    id: 'trade-checker',
    title: 'Adopt Me - Trade Value Checker',
    heading: 'adopt me - trade value checker',
    description: 'Check trade values instantly to avoid bad trades.',
    changelogKey: 'trade-checker',
    images: [
      'scripts/yt-trade-scam.webp',
      'scripts/yt-trade-scam-new.webp',
      'scripts/trade-checker-1.webp',
    ],
  },
  {
    id: 'trade-bypass',
    title: 'Adopt Me - Trade Bypass',
    heading: 'adopt me - trade bypass',
    description: 'Bypass trade restrictions effortlessly.',
    changelogKey: 'trade-bypass',
    images: [
      'scripts/yt-trade-scam.webp',
      'scripts/trade-bypass-1.webp',
    ],
  },
  {
    id: 'food-money',
    title: 'Adopt Me - Food Money Exploit',
    heading: 'adopt me - food money exploit',
    description: 'Exploit food mechanics to earn cash quickly.',
    changelogKey: 'food-money',
    images: [
      'scripts/yt-adoptme-event.webp',
      'scripts/food-money-1.webp',
    ],
  },
  {
    id: 'fps-boost',
    title: 'Adopt Me - FPS Boost & Unlock, Better Graphics, Shaders',
    heading: 'adopt me fps boost & unlock, better graphics, shaders',
    description:
      'Boost your FPS, unlock better graphics and add beautiful shaders to enhance your Adopt Me gaming experience.',
    changelogKey: 'fps-boost',
    images: [
      'scripts/yt-fps-unlock.webp',
      'scripts/yt-fps-unlock2.webp',
    ],
  },
  {
    id: 'axonic-keyless',
    title: 'Adopt Me - Axonic Keyless Hub',
    heading: 'adopt me axonic keyless hub',
    description:
      'Axonic Keyless Hub for Adopt Me — auto-farm, keyless pet collection, and smart task automation in one clean interface.',
    changelogKey: 'axonic-keyless',
    images: [
      'scripts/yt-atherhub.webp',
      'scripts/yt-keyless-script.webp',
      'scripts/axonic-1.webp',
    ],
  },
  {
    id: 'snowy-hub',
    title: 'Adopt Me - Snowy Hub Autofarm',
    heading: 'adopt me snowy hub autofarm',
    description:
      'Snowy Hub delivers full auto-farm for Adopt Me — pet collection, cash farming, and daily tasks automated.',
    changelogKey: 'snowy-hub',
    images: [
      'scripts/yt-eclipse-showcase.webp',
      'scripts/snowy-1.webp',
      'scripts/snowy-2.webp',
    ],
  },
  {
    id: 'forge-hub',
    title: 'Adopt Me - Forge Hub Full Tasks',
    heading: 'adopt me forge hub full tasks',
    description:
      'Forge Hub covers every Adopt Me task — auto-farm, pet collection, obby completion, and more in a single script.',
    changelogKey: 'forge-hub',
    images: [
      'scripts/yt-adoptme-event.webp',
      'scripts/forge-1.webp',
      'scripts/forge-2.webp',
    ],
  },
  {
    id: 'dp-hub',
    title: 'Adopt Me - DP Hub House Clone',
    heading: 'adopt me dp hub house clone',
    description:
      'DP Hub clones the Adopt Me house system — auto-feed, auto-farm, and pet management all in one.',
    changelogKey: 'dp-hub',
    images: [
      'scripts/yt-pet-spawner-halloween.webp',
      'scripts/dp-hub-1.webp',
    ],
  },
];

export interface ChangelogEntry {
  date: string;
  changes: string;
}

const CHANGELOGS: Record<string, ChangelogEntry[]> = {
  'pet-spawner': [
    { date: '2025-06-29', changes: '🆕 Listed on the original xlam HUB page with a version-history panel (commit e1840dc)' },
    { date: '2025-07-02', changes: '📦 Old-hub loader rebuild uploaded to rdevx23/Serga-script (commit da9ca72)' },
    { date: '2026-01-09', changes: '📦 Root-site loader build uploaded: admhub-ou.lua (Susibaka2754/apilatest commit 198af9a)' },
    { date: '2026-01-10', changes: '🔧 Original hub page updated (commit d3d300b)' },
    { date: '2026-02-22', changes: '🔧 Root-site loader admhub-ou.lua updated (commit 1c3ddea)' },
    { date: '2026-03-03', changes: '🔧 Original hub page updated (commit 9a5df52)' },
    { date: '2026-04-05', changes: '🔧 Root-site loader admhub-ou.lua updated (commit e234c9f)' },
    { date: '2026-07-18', changes: '🚀 Deployed on the rebuilt Vite hub (commit f420e50); card gained gallery images and changelog entries (commit cdff080)' },
    { date: '2026-08-02', changes: '🎨 Title cleaned to "Adopt Me - Pet Spawner (Visual)"; tag chips removed from all cards (commit fe6d877)' },
    { date: '2026-12-11', changes: '🚀 Rebuilt hub: streaming starfield, mobile-first layout, cache-proof deploys' },
  ],
  autofarm: [
    { date: '2025-06-29', changes: '🆕 Original xlam HUB page published with the Eclipse Hub autofarm card (commit e1840dc)' },
    { date: '2026-02-14', changes: '📦 Eclipse Hub v3 loader committed to rdevx23/testing as eclipsehubv3.lua (rename commit 7654131)' },
    { date: '2026-02-23', changes: '🔧 Eclipse Hub v3 loader updated (commit 0fda034)' },
    { date: '2026-07-18', changes: '🚀 Eclipse Hub v3 deployed as the copy script on the drain site (commit 02a4913)' },
    { date: '2026-07-18', changes: '🖼️ Card rebuilt on the Vite hub with gallery images and changelog entries (commit cdff080)' },
    { date: '2026-08-02', changes: '🧹 Tag chips removed from all cards (commit fe6d877)' },
    { date: '2026-12-11', changes: '🚀 Rebuilt hub: streaming starfield, mobile-first layout, cache-proof deploys' },
  ],
  'trade-checker': [
    { date: '2025-06-29', changes: '🆕 Listed on the original xlam HUB page (commit e1840dc)' },
    { date: '2025-07-02', changes: '📦 Old-hub loader rebuild uploaded to rdevx23/Serga-script (commit da9ca72)' },
    { date: '2026-01-09', changes: '📦 Root-site loader build uploaded: admhub-ou.lua (Susibaka2754/apilatest commit 198af9a)' },
    { date: '2026-01-10', changes: '🔧 Original hub page updated (commit d3d300b)' },
    { date: '2026-02-22', changes: '🔧 Root-site loader admhub-ou.lua updated (commit 1c3ddea)' },
    { date: '2026-03-03', changes: '🔧 Original hub page updated (commit 9a5df52)' },
    { date: '2026-04-05', changes: '🔧 Root-site loader admhub-ou.lua updated (commit e234c9f)' },
    { date: '2026-07-18', changes: '🚀 Deployed on the rebuilt Vite hub (commit f420e50); card gained gallery images and changelog entries (commit cdff080)' },
    { date: '2026-08-02', changes: '🧹 Tag chips removed from all cards (commit fe6d877)' },
    { date: '2026-12-11', changes: '🚀 Rebuilt hub: streaming starfield, mobile-first layout, cache-proof deploys' },
  ],
  'trade-bypass': [
    { date: '2025-06-29', changes: '🆕 Listed on the original xlam HUB page (commit e1840dc)' },
    { date: '2025-07-02', changes: '📦 Old-hub loader rebuild uploaded to rdevx23/Serga-script (commit da9ca72)' },
    { date: '2026-01-09', changes: '📦 Root-site loader build uploaded: admhub-ou.lua (Susibaka2754/apilatest commit 198af9a)' },
    { date: '2026-01-10', changes: '🔧 Original hub page updated (commit d3d300b)' },
    { date: '2026-02-22', changes: '🔧 Root-site loader admhub-ou.lua updated (commit 1c3ddea)' },
    { date: '2026-03-03', changes: '🔧 Original hub page updated (commit 9a5df52)' },
    { date: '2026-04-05', changes: '🔧 Root-site loader admhub-ou.lua updated (commit e234c9f)' },
    { date: '2026-07-18', changes: '🚀 Deployed on the rebuilt Vite hub (commit f420e50); card gained gallery images and changelog entries (commit cdff080)' },
    { date: '2026-08-02', changes: '🧹 Tag chips removed from all cards (commit fe6d877)' },
    { date: '2026-12-11', changes: '🚀 Rebuilt hub: streaming starfield, mobile-first layout, cache-proof deploys' },
  ],
  'food-money': [
    { date: '2025-06-29', changes: '🆕 Listed on the original xlam HUB page (commit e1840dc)' },
    { date: '2025-07-02', changes: '📦 Old-hub loader rebuild uploaded to rdevx23/Serga-script (commit da9ca72)' },
    { date: '2026-01-09', changes: '📦 Root-site loader build uploaded: admhub-ou.lua (Susibaka2754/apilatest commit 198af9a)' },
    { date: '2026-01-10', changes: '🔧 Original hub page updated (commit d3d300b)' },
    { date: '2026-02-22', changes: '🔧 Root-site loader admhub-ou.lua updated (commit 1c3ddea)' },
    { date: '2026-03-03', changes: '🔧 Original hub page updated (commit 9a5df52)' },
    { date: '2026-04-05', changes: '🔧 Root-site loader admhub-ou.lua updated (commit e234c9f)' },
    { date: '2026-07-18', changes: '🚀 Deployed on the rebuilt Vite hub (commit f420e50); card gained gallery images and changelog entries (commit cdff080)' },
    { date: '2026-08-02', changes: '🧹 Tag chips removed from all cards (commit fe6d877)' },
    { date: '2026-12-11', changes: '🚀 Rebuilt hub: streaming starfield, mobile-first layout, cache-proof deploys' },
  ],
  'fps-boost': [
    { date: '2025-06-29', changes: '🆕 Listed on the original xlam HUB page (commit e1840dc)' },
    { date: '2025-07-02', changes: '📦 Old-hub loader rebuild uploaded to rdevx23/Serga-script (commit da9ca72)' },
    { date: '2026-01-09', changes: '📦 Root-site loader build uploaded: admhub-ou.lua (Susibaka2754/apilatest commit 198af9a)' },
    { date: '2026-01-10', changes: '🔧 Original hub page updated (commit d3d300b)' },
    { date: '2026-02-22', changes: '🔧 Root-site loader admhub-ou.lua updated (commit 1c3ddea)' },
    { date: '2026-03-03', changes: '🔧 Original hub page updated (commit 9a5df52)' },
    { date: '2026-04-05', changes: '🔧 Root-site loader admhub-ou.lua updated (commit e234c9f)' },
    { date: '2026-07-18', changes: '🚀 Deployed on the rebuilt Vite hub (commit f420e50); card gained gallery images and changelog entries (commit cdff080)' },
    { date: '2026-08-02', changes: '🧹 Tag chips removed from all cards (commit fe6d877)' },
    { date: '2026-12-11', changes: '🚀 Rebuilt hub: streaming starfield, mobile-first layout, cache-proof deploys' },
  ],
  'axonic-keyless': [
    { date: '2026-07-18', changes: '🆕 Added as a new listing with gallery images and an initial changelog (commit cdff080)' },
    { date: '2026-07-18', changes: '🔗 Card gained ?s= deep links and a detail modal in the rebuilt hub (commit 639000b)' },
    { date: '2026-08-02', changes: '🧹 Tag chips removed from all cards (commit fe6d877)' },
    { date: '2026-12-11', changes: '🚀 Rebuilt hub: streaming starfield, mobile-first layout, cache-proof deploys' },
  ],
  'snowy-hub': [
    { date: '2026-07-18', changes: '🆕 Added as a new listing with gallery images and an initial changelog (commit cdff080)' },
    { date: '2026-07-18', changes: '🔗 Card gained ?s= deep links and a detail modal in the rebuilt hub (commit 639000b)' },
    { date: '2026-08-02', changes: '🧹 Tag chips removed from all cards (commit fe6d877)' },
    { date: '2026-12-11', changes: '🚀 Rebuilt hub: streaming starfield, mobile-first layout, cache-proof deploys' },
  ],
  'forge-hub': [
    { date: '2026-07-18', changes: '🆕 Added as a new listing with gallery images and an initial changelog (commit cdff080)' },
    { date: '2026-07-18', changes: '🔗 Card gained ?s= deep links and a detail modal in the rebuilt hub (commit 639000b)' },
    { date: '2026-08-02', changes: '🧹 Tag chips removed from all cards (commit fe6d877)' },
    { date: '2026-12-11', changes: '🚀 Rebuilt hub: streaming starfield, mobile-first layout, cache-proof deploys' },
  ],
  'dp-hub': [
    { date: '2026-07-18', changes: '🆕 Added as a new listing with gallery images and an initial changelog (commit cdff080)' },
    { date: '2026-07-18', changes: '🔗 Card gained ?s= deep links and a detail modal in the rebuilt hub (commit 639000b)' },
    { date: '2026-08-02', changes: '🧹 Tag chips removed from all cards (commit fe6d877)' },
    { date: '2026-12-11', changes: '🚀 Rebuilt hub: streaming starfield, mobile-first layout, cache-proof deploys' },
  ],
};

export function getChangelog(scriptId: string | undefined): ChangelogEntry[] {
  return (scriptId && CHANGELOGS[scriptId]) || [];
}
