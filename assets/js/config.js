/*
 * SAGUAS Client -- site configuration.
 * Edit this file to plug in official SAGUAS channels and update the download.
 * Empty strings hide that channel (the UI shows a neutral "em breve" state).
 */
window.SAGUAS_CONFIG = {
  download: {
    href: "downloads/SAGUAS-Client-1.5.1-win64.zip",
    fileName: "SAGUAS-Client-1.5.1-win64.zip",
    version: "1.5.1",
    base: "DDNet 20.3",
    size: "59,0 MB",
    sha256: "1CC102476C8797725005E73E25DFC99A0769FC5F4DD398EF3A396B322ACE17D4",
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
