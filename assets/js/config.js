/*
 * SAGUAS Client -- site configuration.
 * Edit this file to plug in official SAGUAS channels and update the download.
 * Empty strings hide that channel (the UI shows a neutral "em breve" state).
 */
window.SAGUAS_CONFIG = {
  download: {
    href: "downloads/SAGUAS-Client-1.1.1-win64.zip",
    fileName: "SAGUAS-Client-1.1.1-win64.zip",
    version: "1.1.1",
    base: "DDNet 20.2.1",
    size: "58,7 MB",
    sha256: "3780B1BFC76C2D0DD3DA58168D5C2E302071E32D3934BCF08A18831640EF0AFD",
  },
  // Official SAGUAS channels. Fill when published, e.g. "https://discord.gg/xxxx".
  links: {
    discord: "https://discord.gg/2TJWkMRv29",
    support: "",
    youtube: "",
    x: "",
    instagram: "",
  },
  // Optional showcase clips: [{ title, desc, src, poster, type }].
  // Empty shows the neutral "Em breve" video slot; add entries to render native players.
  videos: [],
};
