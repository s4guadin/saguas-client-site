/*
 * SAGUAS Client -- site configuration.
 * Edit this file to plug in official SAGUAS channels and update the download.
 * Empty strings hide that channel (the UI shows a neutral "em breve" state).
 */
window.SAGUAS_CONFIG = {
  download: {
    href: "downloads/SAGUAS-Client-1.0.0-win64.zip",
    fileName: "SAGUAS-Client-1.0.0-win64.zip",
    version: "1.0.0",
    base: "DDNet 20.2.1",
    size: "58,6 MB",
    sha256: "3B031B4DCE096F25BAE1E1C231B3073C20534D599E76B1282B5C1195EA95ABD0",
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
