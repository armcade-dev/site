// Every system Armcade runs, in the latest release. The /systems page, the landing's names and their count come from
// here; the facts, from armcade's docs/emulators.md, its catalog and its list of RetroArch cores. System files are
// named by kind, never by file name.

const emulators = {
  armsx2: { name: "ARMSX2", url: "https://github.com/ARMSX2/ARMSX2" },
  azahar: { name: "Azahar", url: "https://azahar-emu.org/" },
  azaharRf: { name: "Azahar RF", url: "https://github.com/rfandango/azahar-rf" },
  banana: { name: "Banana Native", url: "https://git.eden-emu.dev/Wick3dPhant0m/BananaNative" },
  dolphin: { name: "Dolphin", url: "https://dolphin-emu.org/" },
  duckstation: { name: "DuckStation", url: "https://github.com/stenzek/duckstation" },
  eden: { name: "Eden", url: "https://git.eden-emu.dev/eden-emu/eden" },
  melonds: { name: "melonDS", url: "https://melonds.kuribo64.net/" },
  pcsx2: { name: "PCSX2", url: "https://pcsx2.net/" },
  ppsspp: { name: "PPSSPP", url: "https://www.ppsspp.org/" },
  retroarch: { name: "RetroArch", url: "https://www.retroarch.com/" },
  rpcs3: { name: "RPCS3", url: "https://rpcs3.net/" },
  xendroid: { name: "Xendroid+", url: "https://github.com/phforner0/Xendroid-Plus" },
  xenia: { name: "Xenia Edge", url: "https://github.com/has207/xenia-edge" },
};
const e = emulators;

const ARCHIVE = "zip or 7z";
const DISCS = "A game of several discs is one entry in your library.";

// classic is a console RetroArch runs, alike on ARM and x86_64. Its cores go best first: the first is the default.
const classic = (system) => ({ arm: [e.retroarch], x86: [e.retroarch], needs: "Nothing", achievements: true, ...system });

// A system's `arm` and `x86` are what runs it there, the default first. Where Armcade installs none, the
// list is empty and `x86Note` says what there is.
const makers = [
  {
    name: "Atari",
    systems: [
      classic({
        id: "atari2600", name: "Atari 2600", year: 1977, files: `a26, ${ARCHIVE}`,
        cores: ["Stella", "Stella 2014", "Stella 2023", "Tia"],
      }),
      classic({
        id: "atari7800", name: "Atari 7800", year: 1986, files: `a78, ${ARCHIVE}`,
        cores: ["ProSystem"],
      }),
      classic({
        id: "atarilynx", name: "Atari Lynx", year: 1989, files: `lnx, ${ARCHIVE}`,
        cores: ["Handy", "Beetle Lynx", "Gearlynx", "Holani"],
      }),
    ],
  },
  {
    name: "Bandai",
    systems: [
      classic({
        id: "wonderswan", name: "WonderSwan", year: 1999, files: `ws, ${ARCHIVE}`,
        cores: ["Beetle WonderSwan"],
      }),
      classic({
        id: "wonderswancolor", name: "WonderSwan Color", year: 2000, files: `wsc, ${ARCHIVE}`,
        cores: ["Beetle WonderSwan"],
      }),
    ],
  },
  {
    name: "Microsoft",
    systems: [
      classic({
        id: "xbox", post: "/blog/xbox-and-xbox-360-games", name: "Xbox", year: 2001, files: "iso, chd",
        cores: ["hakuX-lr"],
        achievements: false,
        notes: ["Its core, hakuX-lr, comes from its own project. On x86_64 it needs KVM and has not been tested."],
      }),
      {
        id: "xbox360", post: "/blog/xbox-360-xendroid-sega-saturn", name: "Xbox 360", year: 2005, files: "iso, zar, or the folder of an extracted disc",
        arm: [e.xendroid, e.xenia], x86: [e.xenia], needs: "Nothing", achievements: false,
        notes: [
          "Xendroid+ is made for Adreno GPUs, the ones in Snapdragon handhelds. It shares profiles and saves with Xenia Edge, but not settings.",
          "The ARM builds of both emulators for Linux are Armcade's own and unofficial: tell us about their problems, not their authors.",
        ],
      },
    ],
  },
  {
    name: "NEC",
    systems: [
      classic({
        id: "pcengine", name: "PC Engine", year: 1987, files: `pce, ${ARCHIVE}`,
        cores: ["Beetle PCE Fast", "Beetle PCE", "Geargrafx", "Beetle SuperGrafx"],
      }),
    ],
  },
  {
    name: "Nintendo",
    systems: [
      classic({
        id: "nes", name: "NES", year: 1983, files: `nes, unf, unif, fds, ${ARCHIVE}`,
        cores: ["FCEUmm", "Mesen", "Nestopia", "QuickNES", "fixNES", "MesenCE", "RustyNES"],
        notes: ["Famicom Disk System games (fds) need a BIOS, which Armcade does not add for you yet."],
      }),
      classic({
        id: "snes", name: "Super Nintendo", year: 1990, files: `sfc, smc, ${ARCHIVE}`,
        cores: ["Snes9x", "bsnes", "Mesen-S", "Beetle Supafaust", "Snes9x 2010", "Snes9x 2005 Plus", "Snes9x 2005", "Snes9x 2002", "bsnes-mercury Performance", "bsnes-mercury Balanced", "bsnes-mercury Accuracy", "bsnes 2014 Performance", "bsnes 2014 Balanced", "bsnes 2014 Accuracy", "bsnes-hd beta (x86_64)", "bsnes-jg", "bsnes C++98 (v085)", "Beetle bsnes", "nSide (Super Famicom Balanced)"],
      }),
      classic({
        id: "n64", name: "Nintendo 64", year: 1996, files: `z64, n64, v64, ${ARCHIVE}`,
        cores: ["Mupen64Plus-Next", "ParaLLEl N64"],
      }),
      {
        id: "gc", name: "GameCube", year: 2001, files: "iso, gcm, rvz, wia, gcz, wbfs, ciso",
        arm: [e.dolphin], x86: [e.dolphin], needs: "Nothing", achievements: true,
        notes: [DISCS, "Achievements are found for iso, gcm and rvz files only."],
      },
      {
        id: "wii", name: "Wii", year: 2006, files: "iso, gcm, rvz, wia, gcz, wbfs, ciso",
        arm: [e.dolphin], x86: [e.dolphin], needs: "Nothing", achievements: true,
        notes: ["The Wii Remote is played on the handheld's controls: with a Nunchuk, alone, sideways or as a Classic Controller, for all games or for one.", "Achievements are found for iso, gcm and rvz files only."],
      },
      {
        id: "switch", name: "Nintendo Switch", year: 2017, files: "nsp, nsz, xci, xcz; nup on ARM",
        arm: [e.eden, e.banana], x86: [e.eden], needs: "Keys and firmware", achievements: false,
        notes: [
          "Armcade finds a game's updates and DLC next to it and adds them.",
          "Banana Native runs the nup files, which need no keys or firmware, and only the games it supports.",
        ],
      },
      {
        id: "switch2", post: "/blog/switch-2-games", name: "Nintendo Switch 2", year: 2025, files: "nup",
        arm: [e.banana], x86: [], x86Note: "No, ARM only", needs: "Nothing", achievements: false, experimental: true,
        notes: [
          "Only the games Banana Native supports: some play well, others barely start. Its page lists them.",
          "Each game is prepared before its first start, which takes minutes and 8 GB of free space. An update of the game or of Banana Native can ask for it again.",
        ],
      },
      classic({
        id: "gb", name: "Game Boy", year: 1989, files: `gb, ${ARCHIVE}`,
        cores: ["Gambatte", "mGBA", "SameBoy (x86_64)", "Gearboy", "TGB Dual", "DoubleCherryGB", "fixGB", "IroGB"],
      }),
      classic({
        id: "virtualboy", name: "Virtual Boy", year: 1995, files: `vb, ${ARCHIVE}`,
        cores: ["Beetle VB"],
      }),
      classic({
        id: "gbc", name: "Game Boy Color", year: 1998, files: `gbc, ${ARCHIVE}`,
        cores: ["Gambatte", "mGBA", "SameBoy (x86_64)", "Gearboy", "TGB Dual", "DoubleCherryGB", "fixGB", "IroGB"],
      }),
      classic({
        id: "gba", name: "Game Boy Advance", year: 2001, files: `gba, ${ARCHIVE}`,
        cores: ["mGBA", "gpSP", "VBA-M", "VBA Next", "Beetle GBA", "Meteor"],
      }),
      {
        id: "nds", name: "Nintendo DS", year: 2004, files: `nds, ${ARCHIVE}`,
        arm: [e.melonds], x86: [], x86Note: "Only melonDS you installed", needs: "Nothing", achievements: false,
        notes: ["On a handheld with two screens, the bottom one shows on the second, with touch."],
      },
      {
        id: "n3ds", name: "Nintendo 3DS", year: 2011, files: "3ds, cci, cxi, app, 3dsx, zcci, zcxi, z3dsx",
        arm: [e.azaharRf, e.azahar], x86: [], x86Note: "Only Azahar you installed", needs: "Nothing", achievements: false,
        notes: [
          "Games must be decrypted dumps.",
          "On a handheld with two screens, the bottom one shows on the second, with touch. With one, both show side by side.",
          "Armcade finds a game's updates and DLC, as cia files, and adds them.",
        ],
      },
    ],
  },
  {
    name: "Sega",
    systems: [
      classic({
        id: "sg-1000", name: "SG-1000", year: 1983, files: `sg, ${ARCHIVE}`,
        cores: ["Genesis Plus GX", "PicoDrive", "Gearsystem", "Genesis Plus GX Wide"],
      }),
      classic({
        id: "mastersystem", name: "Master System", year: 1985, files: `sms, ${ARCHIVE}`,
        cores: ["Genesis Plus GX", "PicoDrive", "Gearsystem", "SMS Plus GX", "Genesis Plus GX Wide"],
      }),
      classic({
        id: "megadrive", name: "Mega Drive", year: 1988, files: `md, gen, smd, bin, ${ARCHIVE}`,
        cores: ["Genesis Plus GX", "PicoDrive", "BlastEm", "ClownMDEmu", "Genesis Plus GX Wide"],
        notes: ["Also known as the Genesis."],
      }),
      classic({
        id: "segacd", name: "Mega-CD", year: 1991, files: "chd, cue, iso",
        cores: ["Genesis Plus GX", "PicoDrive", "ClownMDEmu", "Genesis Plus GX Wide"],
        needs: "A BIOS, of your games' region",
        notes: ["Also known as the Sega CD.", DISCS, "ClownMDEmu needs no BIOS, but runs the first disc alone."],
      }),
      classic({
        id: "sega32x", name: "32X", year: 1994, files: `32x, bin, ${ARCHIVE}`,
        cores: ["PicoDrive"],
      }),
      classic({
        id: "saturn", post: "/blog/xbox-360-xendroid-sega-saturn", name: "Saturn", year: 1994, files: "chd, cue",
        cores: ["Beetle Saturn", "YabaSanshiro"],
        needs: "A BIOS, of your games' region",
        notes: [DISCS, "YabaSanshiro takes a BIOS of any region, and runs the first disc alone."],
      }),
      classic({
        id: "dreamcast", name: "Dreamcast", year: 1998, files: "gdi, cue, chd, cdi",
        cores: ["Flycast"],
        needs: "Nothing; a BIOS is optional",
        notes: [DISCS, "Achievements are found for every format but cdi."],
      }),
      classic({
        id: "gamegear", name: "Game Gear", year: 1990, files: `gg, ${ARCHIVE}`,
        cores: ["Genesis Plus GX", "PicoDrive", "Gearsystem", "SMS Plus GX", "Genesis Plus GX Wide"],
      }),
    ],
  },
  {
    name: "SNK",
    systems: [
      classic({
        id: "ngp", name: "Neo Geo Pocket", year: 1998, files: `ngp, ${ARCHIVE}`,
        cores: ["Beetle NeoPop", "RACE"],
      }),
      classic({
        id: "ngpc", name: "Neo Geo Pocket Color", year: 1999, files: `ngc, ngpc, ${ARCHIVE}`,
        cores: ["Beetle NeoPop", "RACE"],
      }),
    ],
  },
  {
    name: "Sony",
    systems: [
      {
        id: "psx", name: "PlayStation", year: 1994, files: "chd, cue, iso",
        arm: [e.duckstation, e.retroarch], x86: [e.duckstation, e.retroarch], needs: "A BIOS, of your games' region", achievements: true,
        cores: ["SwanStation", "PCSX-ReARMed", "Beetle PSX HW", "Beetle PSX"],
        notes: [DISCS, "With RetroArch, PCSX-ReARMed needs no BIOS."],
      },
      {
        id: "ps2", name: "PlayStation 2", year: 2000, files: "iso, chd, cso",
        arm: [e.armsx2], x86: [e.pcsx2], needs: "A BIOS", achievements: true,
        notes: ["Widescreen can be set for one game or for all."],
      },
      {
        id: "ps3", name: "PlayStation 3", year: 2006, files: "iso, or the folder of a disc",
        arm: [e.rpcs3], x86: [e.rpcs3], needs: "Firmware", achievements: false,
        notes: ["An encrypted iso needs its disc key next to it.", "The first start of a game takes minutes, while RPCS3 prepares it."],
      },
      {
        id: "psp", name: "PSP", year: 2004, files: "iso, cso, chd",
        arm: [e.ppsspp], x86: [e.ppsspp], needs: "Nothing", achievements: true,
        notes: ["Armcade finds a game's DLC and adds it."],
      },
    ],
  },
];

const all = makers.flatMap((maker) => maker.systems);

module.exports = {
  makers,
  // The names, in the order the consoles came out.
  byYear: [...all].sort((a, b) => a.year - b.year),
  count: all.length,
};
