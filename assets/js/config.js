/*
 * SAGUAS Client -- site configuration.
 * Edit this file to plug in official SAGUAS channels and update the download.
 * Empty strings hide that channel (the UI shows a neutral "em breve" state).
 */
window.SAGUAS_CONFIG = {
  download: {
    href: "downloads/SAGUAS-Client-1.2.0-win64.zip",
    fileName: "SAGUAS-Client-1.2.0-win64.zip",
    version: "1.2.0",
    base: "DDNet 20.2.1",
    size: "59,1 MB",
    sha256: "2C714CA5FD4BF20AEB71C37AB0B21BAF5A725939E95558A5CD643B24BD8C45A2",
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
