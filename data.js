// ============================================================
//  EDIT THIS FILE to update the whole website.
//  Anything marked "placeholder" is made up: replace it.
// ============================================================

const SITE = {
  name: "Pacificana",
  state: "California",
  tagline: "A Minecraft city on the Pacific coast, home to railways, shops and neighborhoods built by players.",

  server: { address: "pacificanaca.play.hosting", version: "1.20.1" },
  discord: { invite: "https://discord.gg/bJqcuM84jG", code: "bJqcuM84jG" },

  about: [
    "Pacificana is a fictional California city built in Minecraft. Players run the companies that keep it moving: railways, shops, services and more.",
    "Placeholder: replace this with the story of Pacificana, such as when the server started, what the city looks like and what makes it special."
  ],
  facts: {
    "Minecraft version": "1.20.1",
    "Companies": "1+ (placeholder)",
    "Opened": "2026 (placeholder)"
  },

  // One entry per company on the server. url is optional: leave "" for no link.
  companies: [
    {
      name: "Burlington Railways",
      kind: "Railway",
      text: "Three lines, ten stations and four districts. The easiest way to get around Pacificana.",
      url: "",
      urlLabel: "Visit the railway site"
    },
    { name: "Example Company B", kind: "Placeholder", text: "Placeholder: describe the company here.", url: "", urlLabel: "" },
    { name: "Example Company C", kind: "Placeholder", text: "Placeholder: describe the company here.", url: "", urlLabel: "" }
  ],

  join: [
    "Open Minecraft Java Edition and choose version <strong>1.20.1</strong>.",
    "Go to Multiplayer, choose Add Server, and enter <code>pacificanaca.play.hosting</code>.",
    "Join our Discord at <a href=\"https://discord.gg/bJqcuM84jG\" target=\"_blank\" rel=\"noopener\">discord.gg/bJqcuM84jG</a> to meet players and ask for help.",
    "Placeholder: add any whitelist or first-join steps here."
  ],

  rules: [
    "Be respectful to every player.",
    "No griefing, stealing or damaging other players' builds.",
    "No cheating, hacked clients or exploits.",
    "Keep chat friendly and don't spam.",
    "Ask the owner of a company before building on or near its land.",
    "Placeholder: add your real rules here."
  ],

  news: [
    { date: "November 2026", title: "Pacificana opens on a new server", text: "Burlington Railways and the rest of Pacificana now run on pacificanaca.play.hosting.", highlight: true }
  ],

  gallery: [],   // example: { src: "images/harbor.jpg", caption: "The harbor at dusk" }
  team: []       // example: { name: "Name", role: "Owner" }
};
