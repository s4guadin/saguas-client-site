/*
 * SAGUAS Client -- site configuration.
 * Edit this file to plug in official SAGUAS channels and update the download.
 * Empty strings hide that channel (the UI shows a neutral "em breve" state).
 */
window.SAGUAS_CONFIG = {
  download: {
    href: "downloads/SAGUAS-Client-0.1.0-win64.zip",
    fileName: "SAGUAS-Client-0.1.0-win64.zip",
    version: "0.1.0",
    base: "DDNet 20.2.1",
    size: "59,3 MB",
    sha256: "B2D29330292D5C36315839ACC33077E70F29D130E1ED2846BB605AB59E932744",
  },
  // Official SAGUAS channels. Fill when published, e.g. "https://discord.gg/xxxx".
  links: {
    discord: "",
    support: "",
    youtube: "",
    x: "",
    instagram: "",
  },
  // Optional showcase clips: [{ title, desc, src, poster, type }].
  // Empty shows the neutral "Em breve" video slot; add entries to render native players.
  videos: [],
};
