/* Generated from js/ by npm run build. Do not edit. */
(() => {
  // js/state.js
  var STORAGE_KEY = "ark-settings:v1";
  function blankState() {
    return {
      values: {},
      // setting key -> value, only for settings that differ from the default
      stats: {},
      // stat table key -> { [statIndex]: multiplier }
      lists: {},
      // struct list key -> [{ field: value }]
      custom: { gus: "", game: "", cmd: "" },
      launch: { map: "TheIsland_WP", port: 7777 },
      options: { includeDefaults: false, omitManaged: false }
    };
  }
  var isObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
  function normalize(data) {
    const base = blankState();
    if (!isObj(data)) return base;
    return {
      values: isObj(data.values) ? data.values : {},
      stats: isObj(data.stats) ? data.stats : {},
      lists: isObj(data.lists) ? data.lists : {},
      custom: { ...base.custom, ...isObj(data.custom) ? data.custom : {} },
      launch: { ...base.launch, ...isObj(data.launch) ? data.launch : {} },
      options: { ...base.options, ...isObj(data.options) ? data.options : {} }
    };
  }
  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return normalize(JSON.parse(raw));
    } catch {
    }
    return blankState();
  }
  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
    }
  }
  var state = load();
  var listeners = /* @__PURE__ */ new Set();
  function notify(structural) {
    for (const fn of listeners) fn(state, { structural });
  }
  var store = {
    get state() {
      return state;
    },
    /** Mutate state in place. `structural` asks views to re-render from scratch. */
    update(fn, { structural = false } = {}) {
      fn(state);
      persist();
      notify(structural);
    },
    replace(next) {
      state = normalize(next);
      persist();
      notify(true);
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    }
  };
  var UI_KEY = "ark-settings:ui";
  function uiPref(name, fallback) {
    try {
      return JSON.parse(localStorage.getItem(UI_KEY) || "{}")[name] ?? fallback;
    } catch {
      return fallback;
    }
  }
  function setUiPref(name, value) {
    try {
      const prefs = JSON.parse(localStorage.getItem(UI_KEY) || "{}");
      prefs[name] = value;
      localStorage.setItem(UI_KEY, JSON.stringify(prefs));
    } catch {
    }
  }

  // js/data/settings.js
  var MAPS = [
    { id: "TheIsland_WP", label: "The Island" },
    { id: "TheCenter_WP", label: "The Center" },
    { id: "ScorchedEarth_WP", label: "Scorched Earth" },
    { id: "Aberration_WP", label: "Aberration" },
    { id: "Extinction_WP", label: "Extinction" },
    { id: "Ragnarok_WP", label: "Ragnarok" },
    { id: "Valguero_WP", label: "Valguero" },
    { id: "Astraeos_WP", label: "Astraeos" },
    { id: "LostColony_WP", label: "Lost Colony" },
    { id: "Genesis_WP", label: "Genesis: Part 1" },
    { id: "BobsMissions_WP", label: "Club ARK" }
    // requires the Club ARK mod (CurseForge 1005639) in -mods
    // Premium and community mod maps are not listed: run them with their CurseForge
    // project ID in -mods and the map name given on the mod page.
  ];
  var SETTINGS = [
    // ---- server ----
    {
      key: "SessionName",
      file: "gus",
      section: "SessionSettings",
      category: "server",
      label: "Server name",
      type: "string",
      default: "",
      desc: 'Name shown in the server browser. If empty the game uses "ARK #" followed by a random 6-digit number. Do not wrap it in quotes in the INI.',
      advanced: false
    },
    {
      key: "ServerPassword",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Join password",
      type: "password",
      default: "",
      desc: "If set, players must enter this password to join. Leave empty for a public server. No quotes.",
      advanced: false
    },
    {
      key: "ServerAdminPassword",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Admin password",
      type: "password",
      default: "",
      desc: "Password used with the in-game console (enablecheats) to get admin commands. Also used as the RCON password. No quotes.",
      advanced: false
    },
    {
      key: "RCONEnabled",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Enable RCON",
      type: "bool",
      default: false,
      desc: "Enables remote console access. Needs RCONPort and ServerAdminPassword to be set.",
      advanced: false
    },
    {
      key: "RCONPort",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "RCON port",
      type: "int",
      default: 27020,
      min: 1,
      max: 65535,
      step: 1,
      desc: "TCP port for RCON. Open it in your firewall only if you need remote admin.",
      advanced: false
    },
    {
      key: "RCONServerGameLogBuffer",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "RCON game log buffer",
      type: "int",
      default: 600,
      min: 0,
      max: 1e4,
      step: 50,
      desc: "How many lines of game log are kept for sending over RCON. Coded as a float but use a whole number.",
      advanced: true
    },
    {
      key: "WinLiveMaxPlayers",
      file: "cmd",
      cmd: "arg",
      category: "server",
      label: "Max players",
      type: "int",
      default: 70,
      min: 1,
      max: 200,
      step: 1,
      desc: "Maximum number of players online at once. In ASA this launch argument replaces MaxPlayers in GameUserSettings.ini, which is ignored.",
      advanced: false
    },
    {
      key: "Message",
      file: "gus",
      section: "MessageOfTheDay",
      category: "server",
      label: "Message of the day",
      type: "text",
      default: "",
      desc: "Message shown to players when they log in. Use \\n for a new line. No quotes needed.",
      advanced: false
    },
    {
      key: "Duration",
      file: "gus",
      section: "MessageOfTheDay",
      category: "server",
      label: "Message of the day duration",
      type: "int",
      default: 20,
      min: 1,
      max: 300,
      step: 1,
      desc: "How long the message of the day stays on screen, in seconds.",
      advanced: false
    },
    {
      key: "AdminLogging",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Log admin commands to chat",
      type: "bool",
      default: false,
      desc: "If true, all admin commands are announced in the in-game chat.",
      advanced: false
    },
    {
      key: "AutoSavePeriodMinutes",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Autosave interval",
      type: "float",
      default: 15,
      min: 0,
      max: 120,
      step: 1,
      desc: "Minutes between automatic world saves. 0 means constant saving.",
      advanced: false
    },
    {
      key: "EnableIdlePlayerKick",
      file: "cmd",
      cmd: "flag",
      category: "server",
      label: "Kick idle players",
      type: "bool",
      default: false,
      desc: "Kicks characters that have not moved or interacted within KickIdlePlayersPeriod.",
      advanced: false
    },
    {
      key: "KickIdlePlayersPeriod",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Idle kick period",
      type: "float",
      default: 3600,
      min: 60,
      max: 86400,
      step: 60,
      desc: "Seconds of inactivity before a player is kicked. Requires -EnableIdlePlayerKick.",
      advanced: false
    },
    {
      key: "DontAlwaysNotifyPlayerJoined",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Hide player join notifications",
      type: "bool",
      default: false,
      desc: "If true, disables the global notification when a player joins.",
      advanced: false
    },
    {
      key: "AlwaysNotifyPlayerLeft",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Always notify when a player leaves",
      type: "bool",
      default: false,
      desc: "If true, everyone is notified when a player leaves the server.",
      advanced: true
    },
    {
      key: "globalVoiceChat",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Global voice chat",
      type: "bool",
      default: false,
      desc: "If true, voice chat is heard server-wide instead of by proximity.",
      advanced: false
    },
    {
      key: "ProximityChat",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Proximity text chat",
      type: "bool",
      default: false,
      desc: "If true, only players near each other can see their chat messages.",
      advanced: false
    },
    {
      key: "exclusivejoin",
      file: "cmd",
      cmd: "flag",
      category: "server",
      label: "Whitelist-only join",
      type: "bool",
      default: false,
      desc: "Only players on the allow list (PlayersExclusiveJoinList.txt, by EOS ID) can join.",
      advanced: true
    },
    {
      key: "BanListURL",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Global ban list URL",
      type: "string",
      default: "",
      desc: "URL of a ban list fetched every 10 minutes. Must be in double quotes. The official ASA list is https://cdn2.arkdedicated.com/asa/BanList.txt. HTTP and HTTPS both work.",
      advanced: true
    },
    {
      key: "AdminListURL",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Admin list URL",
      type: "string",
      default: "",
      desc: "Web alternative to AllowedCheaterAccountIDs.txt for listing admins. Refreshed every UpdateAllowedCheatersInterval seconds.",
      advanced: true
    },
    {
      key: "UpdateAllowedCheatersInterval",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Admin list refresh interval",
      type: "float",
      default: 600,
      min: 3,
      max: 86400,
      step: 10,
      desc: "Seconds between checks of the remote admin list. Values under 3 are raised to 3.",
      advanced: true
    },
    {
      key: "BadWordListURL",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Bad words list URL",
      type: "string",
      default: "http://cdn2.arkdedicated.com/asa/badwords.txt",
      desc: "URL of the bad words list used by the name and chat filters.",
      advanced: true
    },
    {
      key: "BadWordWhiteListURL",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Good words list URL",
      type: "string",
      default: "http://cdn2.arkdedicated.com/asa/goodwords.txt",
      desc: "URL of the whitelist of words that the filters should allow.",
      advanced: true
    },
    {
      key: "bFilterCharacterNames",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Filter character names",
      type: "bool",
      default: false,
      desc: "If true, character names are filtered with the bad words and good words lists.",
      advanced: true
    },
    {
      key: "bFilterChat",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Filter chat",
      type: "bool",
      default: false,
      desc: "If true, chat messages are filtered with the bad words and good words lists.",
      advanced: true
    },
    {
      key: "bFilterTribeNames",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Filter tribe names",
      type: "bool",
      default: false,
      desc: "If true, tribe names are filtered with the bad words and good words lists.",
      advanced: true
    },
    {
      key: "LogChatMessages",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Log chat to file",
      type: "bool",
      default: false,
      desc: "If true, chat is saved as JSON in ShooterGame/Saved/Logs/ChatLogs/<SessionName>/. Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "ChatLogFileSplitIntervalSeconds",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Chat log split interval",
      type: "int",
      default: 86400,
      min: 45,
      max: 604800,
      step: 60,
      desc: "Seconds before a new chat log file is started. Minimum 45. Requires LogChatMessages.",
      advanced: true
    },
    {
      key: "ChatLogFlushIntervalSeconds",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Chat log flush interval",
      type: "int",
      default: 86400,
      min: 15,
      max: 604800,
      step: 15,
      desc: "Seconds between writes of the chat log to disk. Minimum 15. Requires LogChatMessages.",
      advanced: true
    },
    {
      key: "ChatLogMaxAgeInDays",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Chat log max age",
      type: "int",
      default: 5,
      min: -1,
      max: 365,
      step: 1,
      desc: "Days of chat logs to keep. A negative value keeps them forever. Requires LogChatMessages.",
      advanced: true
    },
    {
      key: "EnableAFKKickPlayerCountPercent",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Idle kick player threshold",
      type: "float",
      default: 0,
      min: 0,
      max: 1,
      step: 0.05,
      desc: "Only kicks idle players once the online count reaches this fraction of max players (0 to 1, e.g. 0.9 = 90%). 0 = always. Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "UseCharacterTracker",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Character tracker",
      type: "bool",
      default: false,
      desc: "Enables character tracking. The -disableCharacterTracker launch argument overrides it. Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "CustomLiveTuningUrl",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Live tuning URL",
      type: "string",
      default: "",
      desc: "Direct link to a live tuning JSON file. Official ASA servers use https://cdn2.arkdedicated.com/asa/livetuningoverloads.json.",
      advanced: true
    },
    {
      key: "CustomDynamicConfigUrl",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Dynamic config URL",
      type: "string",
      default: "",
      desc: "Direct link to a dynamicconfig.ini file whose supported settings can change without a restart. Requires -UseDynamicConfig. Use HTTP.",
      advanced: true
    },
    {
      key: "CosmeticWhitelistOverride",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "Custom cosmetics whitelist URL",
      type: "string",
      default: "",
      desc: "URL of a comma-separated list of whitelisted custom cosmetic mods. Used with -DoCustomCosmeticValidation.",
      advanced: true
    },
    {
      key: "NPCNetworkStasisRangeScalePlayerCountStart",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "NPC stasis scaling start players",
      type: "int",
      default: 0,
      min: 0,
      max: 200,
      step: 1,
      desc: "Online player count at which NPC network stasis range scaling starts. 0 disables it (official uses 24). INI only.",
      advanced: true
    },
    {
      key: "NPCNetworkStasisRangeScalePlayerCountEnd",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "NPC stasis scaling end players",
      type: "int",
      default: 0,
      min: 0,
      max: 200,
      step: 1,
      desc: "Online player count at which NPCNetworkStasisRangeScalePercentEnd is reached. 0 disables it (official uses 70). INI only.",
      advanced: true
    },
    {
      key: "NPCNetworkStasisRangeScalePercentEnd",
      file: "gus",
      section: "ServerSettings",
      category: "server",
      label: "NPC stasis scaling end percent",
      type: "float",
      default: 0.55,
      min: 0,
      max: 1,
      step: 0.05,
      desc: "Lowest NPC network stasis range scale used once the end player count is reached (official uses 0.5). INI only.",
      advanced: true
    },
    {
      key: "servergamelog",
      file: "cmd",
      cmd: "flag",
      category: "server",
      label: "Server game log",
      type: "bool",
      default: false,
      desc: "Enables admin game logs, also readable over RCON with getgamelog. Written to dated files in the Logs folder.",
      advanced: false
    },
    {
      key: "servergamelogincludetribelogs",
      file: "cmd",
      cmd: "flag",
      category: "server",
      label: "Include tribe logs in game log",
      type: "bool",
      default: false,
      desc: "Adds tribe logs to the server game log. Required for -ServerRCONOutputTribeLogs.",
      advanced: true
    },
    {
      key: "ServerRCONOutputTribeLogs",
      file: "cmd",
      cmd: "flag",
      category: "server",
      label: "Tribe logs over RCON",
      type: "bool",
      default: false,
      desc: "Includes tribe logs in RCON output. Requires -servergamelogincludetribelogs.",
      advanced: true
    },
    {
      key: "CustomNotificationURL",
      file: "cmd",
      cmd: "arg",
      category: "server",
      label: "Custom notification URL",
      type: "string",
      default: "",
      desc: "URL of a server broadcast message to display, as used on officials. HTTP only. Undocumented by Wildcard.",
      advanced: true
    },
    // ---- launch ----
    {
      key: "ServerPlatform",
      file: "cmd",
      cmd: "arg",
      category: "launch",
      label: "Allowed platforms",
      type: "enum",
      default: "ALL",
      options: [{ value: "ALL", label: "All platforms (crossplay)" }, { value: "PC", label: "PC (Steam) only" }, { value: "PC+WINGDK", label: "PC (Steam + Microsoft Store)" }, { value: "PC+XSX+WINGDK", label: "PC + Xbox" }, { value: "PC+PS5", label: "PC + PlayStation" }, { value: "XSX", label: "Xbox only" }, { value: "PS5", label: "PlayStation only" }, { value: "XSX+PS5", label: "Consoles only" }],
      desc: "Platforms allowed to join. ALL enables full crossplay (PC Steam and Microsoft Store plus consoles); combine values with +.",
      advanced: false
    },
    {
      key: "NoBattlEye",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "Disable BattlEye",
      type: "bool",
      default: false,
      desc: "Runs the server without the BattlEye anti-cheat.",
      advanced: false
    },
    {
      key: "mods",
      file: "cmd",
      cmd: "arg",
      category: "launch",
      label: "Mods",
      type: "string",
      default: "",
      desc: "Comma-separated CurseForge project IDs, no spaces. Mods download and update automatically when the server starts.",
      advanced: false
    },
    {
      key: "passivemods",
      file: "cmd",
      cmd: "arg",
      category: "launch",
      label: "Passive mods",
      type: "string",
      default: "",
      desc: "Comma-separated mod IDs whose data is loaded but whose functionality (e.g. spawns) is disabled. Useful in clusters. They do not need to be in -mods too.",
      advanced: true
    },
    {
      key: "ActiveMods",
      file: "gus",
      section: "ServerSettings",
      category: "launch",
      label: "Active mods (INI)",
      type: "string",
      default: "",
      desc: "Comma-separated mod IDs in load order, left-most has the highest priority. In ASA prefer the -mods launch argument.",
      advanced: true
    },
    {
      key: "ActiveMapMod",
      file: "gus",
      section: "ServerSettings",
      category: "launch",
      label: "Active map mod",
      type: "string",
      default: "",
      desc: "Mod ID of the active mod map.",
      advanced: true
    },
    {
      key: "clusterid",
      file: "cmd",
      cmd: "arg",
      category: "launch",
      label: "Cluster ID",
      type: "string",
      default: "",
      desc: "Cluster name shared by all servers that should allow transfers between each other. Pick an uncommon name.",
      advanced: false
    },
    {
      key: "ClusterDirOverride",
      file: "cmd",
      cmd: "arg",
      category: "launch",
      label: "Cluster directory",
      type: "string",
      default: "",
      desc: "Shared folder where cluster transfer data is stored. Every server in the cluster must point to the same path. Requires -clusterid.",
      advanced: false
    },
    {
      key: "NoTransferFromFiltering",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "Block non-cluster transfers",
      type: "bool",
      default: false,
      desc: "Prevents ARK data transfers to and from single player or servers without the same cluster ID.",
      advanced: false
    },
    {
      key: "AltSaveDirectoryName",
      file: "cmd",
      cmd: "option",
      category: "launch",
      label: "Save folder name",
      type: "string",
      default: "",
      desc: "Custom folder name for the world save. ASA still uses the <name>/<map> structure.",
      advanced: true
    },
    {
      key: "culture",
      file: "cmd",
      cmd: "arg",
      category: "launch",
      label: "Server language",
      type: "enum",
      default: "",
      options: [{ value: "", label: "Not set (OS language)" }, { value: "ca", label: "ca" }, { value: "cs", label: "cs" }, { value: "da", label: "da" }, { value: "de", label: "de" }, { value: "en", label: "en" }, { value: "es", label: "es" }, { value: "eu", label: "eu" }, { value: "fi", label: "fi" }, { value: "fr", label: "fr" }, { value: "hu", label: "hu" }, { value: "it", label: "it" }, { value: "ja", label: "ja" }, { value: "ka", label: "ka" }, { value: "ko", label: "ko" }, { value: "nl", label: "nl" }, { value: "pl", label: "pl" }, { value: "pt_BR", label: "pt_BR" }, { value: "ru", label: "ru" }, { value: "sv", label: "sv" }, { value: "th", label: "th" }, { value: "tr", label: "tr" }, { value: "zh", label: "zh" }, { value: "zh-Hans-CN", label: "zh-Hans-CN" }, { value: "zh-TW", label: "zh-TW" }],
      desc: "Overrides the server output language. It does not change the language of clients.",
      advanced: true
    },
    {
      key: "ActiveEvent",
      file: "cmd",
      cmd: "arg",
      category: "launch",
      label: "Active event",
      type: "string",
      default: "",
      desc: "Event name to activate, e.g. WinterWonderland, Easter, Summer, FearEvolved, TurkeyTrial, vday, or None to turn the current event off. In ASA most events are shipped as mods, so this may have no effect.",
      advanced: true
    },
    {
      key: "ServerUseEventColors",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "Event colors",
      type: "bool",
      default: false,
      desc: "Enables event color palettes on spawning creatures.",
      advanced: true
    },
    {
      key: "EasterColors",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "Easter colors",
      type: "bool",
      default: false,
      desc: "Gives spawning creatures a chance to have Easter colors.",
      advanced: true
    },
    {
      key: "UseDynamicConfig",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "Use dynamic config",
      type: "bool",
      default: false,
      desc: "Enables the dynamic config. Without CustomDynamicConfigUrl the official config for the platform is used. Checked on every world save.",
      advanced: true
    },
    {
      key: "usestore",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "Official-style profile storage",
      type: "bool",
      default: false,
      desc: "Stores character profiles inside the world save like official servers. Use -converttostore once to migrate existing data.",
      advanced: true
    },
    {
      key: "converttostore",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "Convert profiles to store",
      type: "bool",
      default: false,
      desc: "Converts existing profile data to the stored format at the next save. Requires -usestore.",
      advanced: true
    },
    {
      key: "GBUsageToForceRestart",
      file: "cmd",
      cmd: "arg",
      category: "launch",
      label: "Memory restart limit",
      type: "int",
      default: 35,
      min: 0,
      max: 256,
      step: 1,
      desc: "Memory in GB at which the server saves and restarts to avoid a crash. 0 disables it.",
      advanced: true
    },
    {
      key: "DoCustomCosmeticValidation",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "Validate custom cosmetics",
      type: "bool",
      default: false,
      desc: "Validates custom cosmetic mods against CosmeticWhitelistOverride.",
      advanced: true
    },
    {
      key: "DisableCustomCosmetics",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "Disable custom cosmetics",
      type: "bool",
      default: false,
      desc: "Disables the custom cosmetic system (skin mods downloaded automatically by clients).",
      advanced: true
    },
    {
      key: "disableCharacterTracker",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "Disable character tracker",
      type: "bool",
      default: false,
      desc: "Disables character tracking. Takes priority over UseCharacterTracker. Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "AlwaysTickDedicatedSkeletalMeshes",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "Always tick idle creature animations",
      type: "bool",
      default: false,
      desc: "Disables the low-FPS optimisation that stops ticking idle creature animations. Fixes some collision mismatches at a performance cost.",
      advanced: true
    },
    {
      key: "disabledinonetrangescaling",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "Disable creature network range scaling",
      type: "bool",
      default: false,
      desc: "Disables the dynamic scaling of creature network replication range by player count.",
      advanced: true
    },
    {
      key: "StasisKeepControllers",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "Keep AI controllers in stasis",
      type: "bool",
      default: false,
      desc: "Keeps creature AI controllers in memory during stasis. Better performance when areas wake up, more memory used.",
      advanced: true
    },
    {
      key: "UseServerNetSpeedCheck",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "Server net speed check",
      type: "bool",
      default: false,
      desc: "Discards excess player movement data per tick. Used on officials; may help CPU-bound servers. Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "ForceDupeLog",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "Force dupe log",
      type: "bool",
      default: false,
      desc: "Forces dupe logs, as on officials. Has no effect if -DisableDupeLogDeletes is set. Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "DisableDupeLogDeletes",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "Disable dupe log deletes",
      type: "bool",
      default: false,
      desc: "Prevents -ForceDupeLog from taking effect. Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "ignoredupeditems",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "Ignore duped items",
      type: "bool",
      default: false,
      desc: "Detected duped items are left in place instead of removed. Checks still run. Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "forceuseperfthreads",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "Force performance threads",
      type: "bool",
      default: false,
      desc: "Forces the use of performance threads. Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "noperfthreads",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "Disable performance threads",
      type: "bool",
      default: false,
      desc: "Disables performance threads. Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "onethread",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "Single thread",
      type: "bool",
      default: false,
      desc: "Disables multithreading. Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "nosound",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "No sound",
      type: "bool",
      default: false,
      desc: "Disables sound to save server resources. Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "EnableSteelShield",
      file: "cmd",
      cmd: "flag",
      category: "launch",
      label: "Nitrado SteelShield",
      type: "bool",
      default: false,
      desc: "Enables SteelShield anti-DDoS protection. Only works on Nitrado-hosted servers. Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "noTributeDownloads",
      file: "gus",
      section: "ServerSettings",
      category: "launch",
      label: "Block all ARK data downloads",
      type: "bool",
      default: false,
      desc: "If true, prevents all downloads from ARK data (obelisks, terminals).",
      advanced: false
    },
    {
      key: "PreventDownloadSurvivors",
      file: "gus",
      section: "ServerSettings",
      category: "launch",
      label: "Block survivor downloads",
      type: "bool",
      default: false,
      desc: "If true, survivors cannot be downloaded from ARK data.",
      advanced: false
    },
    {
      key: "PreventDownloadItems",
      file: "gus",
      section: "ServerSettings",
      category: "launch",
      label: "Block item downloads",
      type: "bool",
      default: false,
      desc: "If true, items cannot be downloaded from ARK data.",
      advanced: false
    },
    {
      key: "PreventDownloadDinos",
      file: "gus",
      section: "ServerSettings",
      category: "launch",
      label: "Block creature downloads",
      type: "bool",
      default: false,
      desc: "If true, creatures cannot be downloaded from ARK data.",
      advanced: false
    },
    {
      key: "PreventUploadSurvivors",
      file: "gus",
      section: "ServerSettings",
      category: "launch",
      label: "Block survivor uploads",
      type: "bool",
      default: false,
      desc: "If true, survivors cannot be uploaded to ARK data.",
      advanced: false
    },
    {
      key: "PreventUploadItems",
      file: "gus",
      section: "ServerSettings",
      category: "launch",
      label: "Block item uploads",
      type: "bool",
      default: false,
      desc: "If true, items cannot be uploaded to ARK data.",
      advanced: false
    },
    {
      key: "PreventUploadDinos",
      file: "gus",
      section: "ServerSettings",
      category: "launch",
      label: "Block creature uploads",
      type: "bool",
      default: false,
      desc: "If true, creatures cannot be uploaded to ARK data.",
      advanced: false
    },
    {
      key: "CrossARKAllowForeignDinoDownloads",
      file: "gus",
      section: "ServerSettings",
      category: "launch",
      label: "Allow non-native creature downloads",
      type: "bool",
      default: false,
      desc: "If true, creatures not native to Aberration can be downloaded there.",
      advanced: true
    },
    {
      key: "MinimumDinoReuploadInterval",
      file: "gus",
      section: "ServerSettings",
      category: "launch",
      label: "Creature re-upload cooldown",
      type: "float",
      default: 0,
      min: 0,
      max: 604800,
      step: 60,
      desc: "Seconds a creature must wait before it can be uploaded again (official uses 43200 = 12 hours).",
      advanced: true
    },
    {
      key: "MaxTributeDinos",
      file: "gus",
      section: "ServerSettings",
      category: "launch",
      label: "Uploaded creature slots",
      type: "int",
      default: 20,
      min: 20,
      max: 273,
      step: 1,
      desc: "Slots for uploaded creatures. Lower values revert to default; very high values risk corrupting cluster data.",
      advanced: true
    },
    {
      key: "MaxTributeItems",
      file: "gus",
      section: "ServerSettings",
      category: "launch",
      label: "Uploaded item slots",
      type: "int",
      default: 50,
      min: 50,
      max: 154,
      step: 1,
      desc: "Slots for uploaded items. Lower values revert to default; very high values risk corrupting cluster data.",
      advanced: true
    },
    {
      key: "MaxTributeCharacters",
      file: "gus",
      section: "ServerSettings",
      category: "launch",
      label: "Uploaded survivor slots",
      type: "int",
      default: 10,
      min: 10,
      max: 20,
      step: 1,
      desc: "Slots for uploaded survivors. Lower values revert to default; raising it may corrupt cluster data.",
      advanced: true
    },
    {
      key: "TributeCharacterExpirationSeconds",
      file: "gus",
      section: "ServerSettings",
      category: "launch",
      label: "Uploaded survivor expiry",
      type: "int",
      default: 0,
      min: 0,
      max: 31536e3,
      step: 3600,
      desc: "Seconds before uploaded survivors expire. 0 or less = never. Keep it the same on all cluster servers and under one year.",
      advanced: true
    },
    {
      key: "TributeDinoExpirationSeconds",
      file: "gus",
      section: "ServerSettings",
      category: "launch",
      label: "Uploaded creature expiry",
      type: "int",
      default: 86400,
      min: 0,
      max: 31536e3,
      step: 3600,
      desc: "Seconds before uploaded creatures expire. 0 or less reverts to default. Keep it the same on all cluster servers and under one year.",
      advanced: true
    },
    {
      key: "TributeItemExpirationSeconds",
      file: "gus",
      section: "ServerSettings",
      category: "launch",
      label: "Uploaded item expiry",
      type: "int",
      default: 86400,
      min: 0,
      max: 31536e3,
      step: 3600,
      desc: "Seconds before uploaded items expire. 0 or less reverts to default. Keep it the same on all cluster servers and under one year.",
      advanced: true
    },
    // ---- general ----
    {
      key: "DifficultyOffset",
      file: "gus",
      section: "ServerSettings",
      category: "general",
      label: "Difficulty offset",
      type: "float",
      default: 1,
      min: 0,
      max: 1,
      step: 0.05,
      desc: "Sets the difficulty level, which scales wild creature levels and loot quality. Usually used together with OverrideOfficialDifficulty.",
      advanced: false
    },
    {
      key: "OverrideOfficialDifficulty",
      file: "gus",
      section: "ServerSettings",
      category: "general",
      label: "Override official difficulty",
      type: "float",
      default: 0,
      min: 0,
      max: 20,
      step: 0.5,
      desc: "Overrides the base difficulty. 5.0 matches official servers (wild creatures up to level 150). 0 disables the override.",
      advanced: false
    },
    {
      key: "DayCycleSpeedScale",
      file: "gus",
      section: "ServerSettings",
      category: "general",
      label: "Day cycle speed",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.01,
      desc: "Speed of the whole day/night cycle. At 1, one real minute is about 28 game minutes; about 0.035 gives a 24-hour real-time day.",
      advanced: false
    },
    {
      key: "DayTimeSpeedScale",
      file: "gus",
      section: "ServerSettings",
      category: "general",
      label: "Daytime speed",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.05,
      desc: "Speed of time during the day, relative to night. Lower values make days longer.",
      advanced: false
    },
    {
      key: "NightTimeSpeedScale",
      file: "gus",
      section: "ServerSettings",
      category: "general",
      label: "Night-time speed",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.05,
      desc: "Speed of time during the night, relative to day. Lower values make nights longer.",
      advanced: false
    },
    {
      key: "ServerCrosshair",
      file: "gus",
      section: "ServerSettings",
      category: "general",
      label: "Crosshair",
      type: "bool",
      default: true,
      desc: "If false, the crosshair is disabled for everyone.",
      advanced: false
    },
    {
      key: "ServerForceNoHUD",
      file: "gus",
      section: "ServerSettings",
      category: "general",
      label: "Force no HUD",
      type: "bool",
      default: false,
      desc: "If true, the HUD is always hidden for creatures and items not owned by your tribe.",
      advanced: false
    },
    {
      key: "AllowHitMarkers",
      file: "gus",
      section: "ServerSettings",
      category: "general",
      label: "Hit markers",
      type: "bool",
      default: true,
      desc: "If false, disables hit markers for ranged attacks.",
      advanced: false
    },
    {
      key: "ShowFloatingDamageText",
      file: "gus",
      section: "ServerSettings",
      category: "general",
      label: "Floating damage numbers",
      type: "bool",
      default: false,
      desc: "If true, shows RPG-style popup damage numbers.",
      advanced: false
    },
    {
      key: "ShowMapPlayerLocation",
      file: "gus",
      section: "ServerSettings",
      category: "general",
      label: "Show own position on map",
      type: "bool",
      default: true,
      desc: "If false, players cannot see their own precise position on the map.",
      advanced: false
    },
    {
      key: "AllowThirdPersonPlayer",
      file: "gus",
      section: "ServerSettings",
      category: "general",
      label: "Third-person view",
      type: "bool",
      default: true,
      desc: "If false, players cannot use the third-person camera.",
      advanced: false
    },
    {
      key: "DisableWeatherFog",
      file: "gus",
      section: "ServerSettings",
      category: "general",
      label: "Disable fog",
      type: "bool",
      default: false,
      desc: "If true, weather fog is disabled.",
      advanced: false
    },
    {
      key: "DisablePvEGamma",
      file: "gus",
      section: "ServerSettings",
      category: "general",
      label: "Block gamma command in PvE",
      type: "bool",
      default: false,
      desc: 'If true, the "gamma" console command cannot be used in PvE.',
      advanced: false
    },
    {
      key: "EnablePvPGamma",
      file: "gus",
      section: "ServerSettings",
      category: "general",
      label: "Allow gamma command in PvP",
      type: "bool",
      default: false,
      desc: 'If true, the "gamma" console command can be used in PvP.',
      advanced: false
    },
    {
      key: "ServerHardcore",
      file: "gus",
      section: "ServerSettings",
      category: "general",
      label: "Hardcore mode",
      type: "bool",
      default: false,
      desc: "If true, characters revert to level 1 when they die.",
      advanced: false
    },
    {
      key: "PreventDiseases",
      file: "gus",
      section: "ServerSettings",
      category: "general",
      label: "Disable diseases",
      type: "bool",
      default: false,
      desc: "If true, diseases such as Swamp Fever are disabled.",
      advanced: false
    },
    {
      key: "NonPermanentDiseases",
      file: "gus",
      section: "ServerSettings",
      category: "general",
      label: "Non-permanent diseases",
      type: "bool",
      default: false,
      desc: "If true, permanent diseases are removed when the player respawns.",
      advanced: false
    },
    {
      key: "bUseSingleplayerSettings",
      file: "game",
      category: "general",
      label: "Single player balance",
      type: "bool",
      default: false,
      desc: "If true, applies the single player balance (faster taming, breeding, crops, etc.) on top of your other settings. Meant for very small servers.",
      advanced: false
    },
    {
      key: "bShowCreativeMode",
      file: "game",
      category: "general",
      label: "Creative mode button",
      type: "bool",
      default: false,
      desc: "If true, adds a button to the pause menu to toggle creative mode.",
      advanced: true
    },
    {
      key: "bDisablePhotoMode",
      file: "game",
      category: "general",
      label: "Disable photo mode",
      type: "bool",
      default: false,
      desc: "If true, photo mode cannot be used.",
      advanced: false
    },
    {
      key: "PhotoModeRangeLimit",
      file: "game",
      category: "general",
      label: "Photo mode range",
      type: "int",
      default: 3e3,
      min: 0,
      max: 1e5,
      step: 100,
      desc: "Maximum distance between the photo mode camera and the player, in Unreal units.",
      advanced: true
    },
    // ---- rates ----
    {
      key: "XPMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "rates",
      label: "XP multiplier",
      type: "float",
      default: 1,
      min: 0,
      max: 100,
      step: 0.1,
      desc: "Scales XP from all sources for players, tribes and tames.",
      advanced: false
    },
    {
      key: "TamingSpeedMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "rates",
      label: "Taming speed",
      type: "float",
      default: 1,
      min: 0,
      max: 100,
      step: 0.1,
      desc: "Scales how fast creatures tame. Higher = faster.",
      advanced: false
    },
    {
      key: "HarvestAmountMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "rates",
      label: "Harvest amount",
      type: "float",
      default: 1,
      min: 0,
      max: 100,
      step: 0.1,
      desc: "Scales the resources gained per hit when harvesting trees, rocks, bushes, corpses, etc.",
      advanced: false
    },
    {
      key: "HarvestHealthMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "rates",
      label: "Harvest node health",
      type: "float",
      default: 1,
      min: 0,
      max: 100,
      step: 0.1,
      desc: 'Scales the "health" of harvestable nodes. Higher values mean more hits per node and a bigger total yield.',
      advanced: false
    },
    {
      key: "ResourcesRespawnPeriodMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "rates",
      label: "Resource respawn period",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.05,
      desc: "Scales the respawn time of resource nodes. Inverse: lower = faster respawn.",
      advanced: false
    },
    {
      key: "ClampResourceHarvestDamage",
      file: "gus",
      section: "ServerSettings",
      category: "rates",
      label: "Clamp resource harvest damage",
      type: "bool",
      default: false,
      desc: "If true, damage a tame deals to a resource is limited by the remaining resource health. Can noticeably reduce yields with strong tools or creatures.",
      advanced: true
    },
    {
      key: "UseOptimizedHarvestingHealth",
      file: "gus",
      section: "ServerSettings",
      category: "rates",
      label: "Optimized harvesting",
      type: "bool",
      default: false,
      desc: "If true, enables a harvesting optimisation for high HarvestAmountMultiplier values (with fewer rare items).",
      advanced: true
    },
    {
      key: "PlayerHarvestingDamageMultiplier",
      file: "game",
      category: "rates",
      label: "Player harvesting damage",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales the damage players deal to harvestable nodes. Higher = faster gathering.",
      advanced: false
    },
    {
      key: "DinoHarvestingDamageMultiplier",
      file: "game",
      category: "rates",
      label: "Creature harvesting damage",
      type: "float",
      default: 3.2,
      min: 0,
      max: 50,
      step: 0.1,
      desc: "Scales the damage tames deal to harvestable nodes. Higher = faster gathering.",
      advanced: false
    },
    {
      key: "KillXPMultiplier",
      file: "game",
      category: "rates",
      label: "Kill XP",
      type: "float",
      default: 1,
      min: 0,
      max: 100,
      step: 0.1,
      desc: "Scales XP earned from kills.",
      advanced: false
    },
    {
      key: "HarvestXPMultiplier",
      file: "game",
      category: "rates",
      label: "Harvest XP",
      type: "float",
      default: 1,
      min: 0,
      max: 100,
      step: 0.1,
      desc: "Scales XP earned from harvesting.",
      advanced: false
    },
    {
      key: "CraftXPMultiplier",
      file: "game",
      category: "rates",
      label: "Craft XP",
      type: "float",
      default: 1,
      min: 0,
      max: 100,
      step: 0.1,
      desc: "Scales XP earned from crafting.",
      advanced: false
    },
    {
      key: "GenericXPMultiplier",
      file: "game",
      category: "rates",
      label: "Generic XP",
      type: "float",
      default: 1,
      min: 0,
      max: 100,
      step: 0.1,
      desc: "Scales the XP gained automatically over time.",
      advanced: false
    },
    {
      key: "SpecialXPMultiplier",
      file: "game",
      category: "rates",
      label: "Special XP",
      type: "float",
      default: 1,
      min: 0,
      max: 100,
      step: 0.1,
      desc: "Scales XP earned from special events.",
      advanced: false
    },
    {
      key: "ResourceNoReplenishRadiusPlayers",
      file: "game",
      category: "rates",
      label: "Resource regrow radius around players",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales the area around players where resources do not regrow. Above 1 = larger area, below 1 = smaller.",
      advanced: true
    },
    {
      key: "ResourceNoReplenishRadiusStructures",
      file: "game",
      category: "rates",
      label: "Resource regrow radius around structures",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales the area around structures where resources do not regrow. Above 1 = larger area, below 1 = smaller.",
      advanced: true
    },
    // ---- players ----
    {
      key: "PlayerDamageMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "players",
      label: "Player damage",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales the damage players deal.",
      advanced: false
    },
    {
      key: "PlayerResistanceMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "players",
      label: "Player resistance",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales the damage players receive. Inverse: lower = tougher (0.5 = half damage taken, 2 = double).",
      advanced: false
    },
    {
      key: "PlayerCharacterFoodDrainMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "players",
      label: "Player food drain",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales how fast players get hungry.",
      advanced: false
    },
    {
      key: "PlayerCharacterWaterDrainMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "players",
      label: "Player water drain",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales how fast players get thirsty.",
      advanced: false
    },
    {
      key: "PlayerCharacterStaminaDrainMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "players",
      label: "Player stamina drain",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales how fast players use stamina.",
      advanced: false
    },
    {
      key: "PlayerCharacterHealthRecoveryMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "players",
      label: "Player health recovery",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales how fast players heal.",
      advanced: false
    },
    {
      key: "OxygenSwimSpeedStatMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "players",
      label: "Oxygen swim speed bonus",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales how much swim speed each level in Oxygen gives.",
      advanced: false
    },
    {
      key: "PreventSpawnAnimations",
      file: "gus",
      section: "ServerSettings",
      category: "players",
      label: "Skip wake-up animation",
      type: "bool",
      default: false,
      desc: "If true, players spawn without the wake-up animation.",
      advanced: false
    },
    {
      key: "ImplantSuicideCD",
      file: "gus",
      section: "ServerSettings",
      category: "players",
      label: "Implant respawn cooldown",
      type: "float",
      default: 28800,
      min: 0,
      max: 86400,
      step: 60,
      desc: 'Seconds between uses of the implant "Respawn" option.',
      advanced: false
    },
    {
      key: "AllowFlyingStaminaRecovery",
      file: "gus",
      section: "ServerSettings",
      category: "players",
      label: "Stamina recovery on flyers",
      type: "bool",
      default: false,
      desc: "If true, players recover stamina while standing on a flyer.",
      advanced: true
    },
    {
      key: "SpectatorPassword",
      file: "gus",
      section: "ServerSettings",
      category: "players",
      label: "Spectator password",
      type: "password",
      default: "",
      desc: 'Lets non-admins spectate with "requestspectator <password>" and "stopspectating". No quotes.',
      advanced: true
    },
    {
      key: "MaxFallSpeedMultiplier",
      file: "game",
      category: "players",
      label: "Fall damage threshold",
      type: "float",
      default: 1,
      min: 0.1,
      max: 100,
      step: 0.1,
      desc: "Scales the fall speed at which players start taking fall damage. Higher = can fall further safely; 0.1 makes a normal jump lethal.",
      advanced: false
    },
    {
      key: "bAllowSpeedLeveling",
      file: "game",
      category: "players",
      label: "Allow movement speed leveling",
      type: "bool",
      default: false,
      desc: "If true, players and non-flying creatures can level Movement Speed.",
      advanced: false
    },
    {
      key: "bUseCorpseLocator",
      file: "game",
      category: "players",
      label: "Corpse locator beam",
      type: "bool",
      default: true,
      desc: "If false, players do not see the green beam marking their dead body.",
      advanced: false
    },
    // ---- dinos ----
    {
      key: "DinoDamageMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Wild creature damage",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales the damage wild creatures deal.",
      advanced: false
    },
    {
      key: "DinoResistanceMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Wild creature resistance",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales the damage wild creatures receive. Inverse: lower = tougher (0.5 = half damage taken).",
      advanced: false
    },
    {
      key: "TamedDinoDamageMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Tamed creature damage",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales the damage tamed creatures deal.",
      advanced: false
    },
    {
      key: "TamedDinoResistanceMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Tamed creature resistance",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales the damage tamed creatures receive. Inverse: lower = tougher (0.5 = half damage taken).",
      advanced: false
    },
    {
      key: "DinoCharacterFoodDrainMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Creature food drain",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales how fast all creatures get hungry. Also affects taming times.",
      advanced: false
    },
    {
      key: "DinoCharacterStaminaDrainMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Creature stamina drain",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales how fast creatures use stamina.",
      advanced: false
    },
    {
      key: "DinoCharacterHealthRecoveryMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Creature health recovery",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales how fast creatures heal.",
      advanced: false
    },
    {
      key: "TamedDinoCharacterFoodDrainMultiplier",
      file: "game",
      category: "dinos",
      label: "Tamed creature food drain",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales how fast tamed creatures consume food.",
      advanced: false
    },
    {
      key: "WildDinoCharacterFoodDrainMultiplier",
      file: "game",
      category: "dinos",
      label: "Wild creature food drain",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales how fast wild creatures consume food.",
      advanced: false
    },
    {
      key: "TamedDinoTorporDrainMultiplier",
      file: "game",
      category: "dinos",
      label: "Tamed creature torpor drain",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales how fast tamed creatures lose torpor.",
      advanced: false
    },
    {
      key: "WildDinoTorporDrainMultiplier",
      file: "game",
      category: "dinos",
      label: "Wild creature torpor drain",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales how fast wild creatures lose torpor (e.g. while being knocked out for taming).",
      advanced: false
    },
    {
      key: "RaidDinoCharacterFoodDrainMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Raid creature food drain",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: 'Scales food drain for "raid" creatures such as the Titanosaur.',
      advanced: true
    },
    {
      key: "AllowRaidDinoFeeding",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Allow Titanosaur feeding",
      type: "bool",
      default: false,
      desc: "If true, Titanosaurs can be fed and so tamed permanently.",
      advanced: true
    },
    {
      key: "MaxTamedDinos",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Server tame limit",
      type: "int",
      default: 5e3,
      min: 0,
      max: 2e4,
      step: 100,
      desc: "Maximum number of tamed creatures on the whole server. Coded as a float but use a whole number.",
      advanced: false
    },
    {
      key: "MaxPersonalTamedDinos",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Tribe tame limit",
      type: "int",
      default: 0,
      min: 0,
      max: 5e3,
      step: 10,
      desc: "Maximum tames per tribe. 0 = no limit (official uses 500 PvE, 300 PvP).",
      advanced: false
    },
    {
      key: "PersonalTamedDinosSaddleStructureCost",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Platform saddle tame cost",
      type: "int",
      default: 0,
      min: 0,
      max: 100,
      step: 1,
      desc: "How many tribe tame slots a platform saddle with structures uses.",
      advanced: true
    },
    {
      key: "bUseTameLimitForStructuresOnly",
      file: "game",
      category: "dinos",
      label: "Tame units for platforms only",
      type: "bool",
      default: false,
      desc: "If true, tame units only count platforms with structures and rafts, effectively removing the limit for other tames.",
      advanced: true
    },
    {
      key: "DestroyTamesOverTheSoftTameLimit",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Enforce soft tame limit",
      type: "bool",
      default: false,
      desc: 'If true, tames above MaxTamedDinos_SoftTameLimit are marked "For Cryo" and destroyed if not cryopodded in time. Logged in the tribe log.',
      advanced: true
    },
    {
      key: "MaxTamedDinos_SoftTameLimit",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Soft tame limit",
      type: "int",
      default: 5e3,
      min: 0,
      max: 2e4,
      step: 100,
      desc: "Server-wide soft tame limit used by DestroyTamesOverTheSoftTameLimit.",
      advanced: true
    },
    {
      key: "MaxTamedDinos_SoftTameLimit_CountdownForDeletionDuration",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Soft tame limit countdown",
      type: "int",
      default: 604800,
      min: 0,
      max: 2592e3,
      step: 3600,
      desc: 'Seconds a tame marked "For Cryo" has before it is destroyed (default 7 days).',
      advanced: true
    },
    {
      key: "DestroyTamesOverLevelClamp",
      file: "game",
      category: "dinos",
      label: "Destroy tames over level",
      type: "int",
      default: 0,
      min: 0,
      max: 1e4,
      step: 1,
      desc: "Tames above this level are deleted on server start. 0 = disabled (official uses 450).",
      advanced: true
    },
    {
      key: "ForceAllowCaveFlyers",
      file: "cmd",
      cmd: "flag",
      category: "dinos",
      label: "Allow flyers in caves",
      type: "bool",
      default: false,
      desc: "Allows flying creatures to enter caves.",
      advanced: false
    },
    {
      key: "AllowFlyerCarryPvE",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Flyer carry in PvE",
      type: "bool",
      default: false,
      desc: "If true, flyers can pick up wild creatures in PvE.",
      advanced: false
    },
    {
      key: "bAllowFlyerSpeedLeveling",
      file: "game",
      category: "dinos",
      label: "Allow flyer speed leveling",
      type: "bool",
      default: false,
      desc: "If true, flyers can level Movement Speed. In ASA this also needs bAllowSpeedLeveling.",
      advanced: false
    },
    {
      key: "bDisableDinoRiding",
      file: "game",
      category: "dinos",
      label: "Disable riding",
      type: "bool",
      default: false,
      desc: "If true, players cannot ride tames.",
      advanced: true
    },
    {
      key: "bDisableDinoTaming",
      file: "game",
      category: "dinos",
      label: "Disable taming",
      type: "bool",
      default: false,
      desc: "If true, players cannot tame wild creatures.",
      advanced: true
    },
    {
      key: "bAllowUnclaimDinos",
      file: "game",
      category: "dinos",
      label: "Allow unclaiming tames",
      type: "bool",
      default: true,
      desc: "If false, players cannot unclaim tames.",
      advanced: true
    },
    {
      key: "bUseDinoLevelUpAnimations",
      file: "game",
      category: "dinos",
      label: "Level-up animations",
      type: "bool",
      default: true,
      desc: "If false, tames do not play their level-up animation.",
      advanced: false
    },
    {
      key: "PassiveTameIntervalMultiplier",
      file: "game",
      category: "dinos",
      label: "Passive tame request interval",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales how often passive-tame creatures ask for food.",
      advanced: true
    },
    {
      key: "DinoCountMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Wild creature count",
      type: "float",
      default: 1,
      min: 0,
      max: 5,
      step: 0.1,
      desc: "Scales the number of wild creatures spawned. Higher values can hurt performance.",
      advanced: true
    },
    {
      key: "ServerAutoForceRespawnWildDinosInterval",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Force wild respawn interval",
      type: "float",
      default: 0,
      min: 0,
      max: 2592e3,
      step: 3600,
      desc: "Seconds after which all wild creatures are force-respawned at server restart. 0 = disabled.",
      advanced: true
    },
    {
      key: "DisableDinoDecayPvE",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Disable tame decay in PvE",
      type: "bool",
      default: false,
      desc: "If true, tames do not decay (become claimable) in PvE.",
      advanced: false
    },
    {
      key: "PvEDinoDecayPeriodMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "PvE tame decay period",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales the PvE tame decay time. Requires DisableDinoDecayPvE to be false.",
      advanced: false
    },
    {
      key: "AutoDestroyDecayedDinos",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Destroy decayed tames",
      type: "bool",
      default: false,
      desc: "If true, claimable decayed tames are destroyed on load instead of staying claimable.",
      advanced: true
    },
    {
      key: "DisableCryopodEnemyCheck",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Cryopods near enemies",
      type: "bool",
      default: false,
      desc: "If true, cryopods can be used while enemies are nearby.",
      advanced: false
    },
    {
      key: "DisableCryopodFridgeRequirement",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Cryopods without fridge",
      type: "bool",
      default: false,
      desc: "If true, cryopods work without being near a powered Cryofridge.",
      advanced: false
    },
    {
      key: "EnableCryoSicknessPVE",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Cryosickness in PvE",
      type: "bool",
      default: false,
      desc: "If true, enables the cryopod cooldown when deploying creatures in PvE.",
      advanced: false
    },
    {
      key: "EnableCryopodNerf",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Cryopod nerf",
      type: "bool",
      default: false,
      desc: "If true, deployed creatures get a temporary debuff. Set CryopodNerfDuration, CryopodNerfDamageMult and CryopodNerfIncomingDamageMultPercent as well, or they default to 0.",
      advanced: true
    },
    {
      key: "CryopodNerfDuration",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Cryopod nerf duration",
      type: "float",
      default: 0,
      min: 0,
      max: 600,
      step: 1,
      desc: "Seconds the cryosickness debuff lasts after deploying a creature (official uses 10).",
      advanced: true
    },
    {
      key: "CryopodNerfDamageMult",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Cryopod nerf damage dealt",
      type: "float",
      default: 0.01,
      min: 0,
      max: 1,
      step: 0.01,
      desc: "Damage multiplier for a deployed creature during the nerf. 0.01 removes 99% of its damage (official uses 0.1).",
      advanced: true
    },
    {
      key: "CryopodNerfIncomingDamageMultPercent",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Cryopod nerf extra damage taken",
      type: "float",
      default: 0,
      min: 0,
      max: 5,
      step: 0.05,
      desc: "Extra damage taken by a deployed creature during the nerf, as a fraction (0.25 = 25% more; official uses 0.25).",
      advanced: true
    },
    {
      key: "CryoHospitalHoursToRegenHP",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Cryo hospital health regen time",
      type: "float",
      default: 1,
      min: 0,
      max: 168,
      step: 0.5,
      desc: "Hours a creature needs in the cryo hospital to regenerate its health.",
      advanced: true
    },
    {
      key: "CryoHospitalHoursToRegenFood",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Cryo hospital food regen time",
      type: "float",
      default: 24,
      min: 0,
      max: 168,
      step: 0.5,
      desc: "Hours a creature needs in the cryo hospital to regenerate its food.",
      advanced: true
    },
    {
      key: "CryoHospitalHoursToDrainTorpor",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Cryo hospital torpor drain time",
      type: "float",
      default: 1,
      min: 0,
      max: 168,
      step: 0.5,
      desc: "Hours a creature needs in the cryo hospital to drain its torpor.",
      advanced: true
    },
    {
      key: "CryoHospitalMatingCooldownReduction",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Cryo hospital mating cooldown reduction",
      type: "float",
      default: 2,
      min: 0,
      max: 100,
      step: 0.1,
      desc: "How strongly the cryo hospital speeds up a stored creature's mating cooldown.",
      advanced: true
    },
    {
      key: "ForceGachaUnhappyInCaves",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Gachas unhappy in caves",
      type: "bool",
      default: true,
      desc: "If true, Gachas become unhappy inside caves.",
      advanced: true
    },
    {
      key: "DisableBurrowDecayTimers",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Disable burrow decay",
      type: "bool",
      default: false,
      desc: "If true, Burrowbuck burrows never decay.",
      advanced: true
    },
    {
      key: "ArmadoggoDeathCooldown",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Armadoggo revive cooldown",
      type: "float",
      default: 3600,
      min: 1,
      max: 86400,
      step: 60,
      desc: "Seconds before an Armadoggo comes back after fatal damage. Must be greater than 0.",
      advanced: true
    },
    {
      key: "YoungIceFoxDeathCooldown",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Veilwyn revive cooldown",
      type: "float",
      default: 3600,
      min: 1,
      max: 86400,
      step: 60,
      desc: "Seconds before a Veilwyn comes back after fatal damage. Must be greater than 0.",
      advanced: true
    },
    {
      key: "CosmoWeaponAmmoReloadAmount",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Cosmo webslinger reload amount",
      type: "float",
      default: 1,
      min: 0,
      max: 100,
      step: 1,
      desc: "How much webslinger ammo the Cosmo regains each reload tick.",
      advanced: true
    },
    {
      key: "MaxCosmoWeaponAmmo",
      file: "gus",
      section: "ServerSettings",
      category: "dinos",
      label: "Cosmo webslinger max ammo",
      type: "float",
      default: -1,
      min: -1,
      max: 1e3,
      step: 1,
      desc: "Fixed maximum webslinger ammo for the Cosmo. -1 = scale with the Cosmo's level.",
      advanced: true
    },
    {
      key: "ForceRespawnDinos",
      file: "cmd",
      cmd: "flag",
      category: "dinos",
      label: "Respawn wild creatures on start",
      type: "bool",
      default: false,
      desc: "Destroys all wild (untamed) creatures at server start so they respawn.",
      advanced: true
    },
    {
      key: "NoWildBabies",
      file: "cmd",
      cmd: "flag",
      category: "dinos",
      label: "No wild babies",
      type: "bool",
      default: false,
      desc: "Disables spawning of wild baby creatures.",
      advanced: true
    },
    {
      key: "NoDinos",
      file: "cmd",
      cmd: "flag",
      category: "dinos",
      label: "No wild creatures",
      type: "bool",
      default: false,
      desc: "Prevents wild creatures from spawning. Existing ones are not removed. Overrides the -NoDinosExcept... options.",
      advanced: true
    },
    {
      key: "NoDinosExceptForcedSpawn",
      file: "cmd",
      cmd: "flag",
      category: "dinos",
      label: "No wild creatures except forced spawns",
      type: "bool",
      default: false,
      desc: "Prevents wild spawns except forced ones. Do not combine with -NoDinos. Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "NoDinosExceptStreamingSpawn",
      file: "cmd",
      cmd: "flag",
      category: "dinos",
      label: "No wild creatures except streaming spawns",
      type: "bool",
      default: false,
      desc: "Prevents wild spawns except streaming ones. Do not combine with -NoDinos or -NoDinosExceptForcedSpawn. Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "NoDinosExceptManualSpawn",
      file: "cmd",
      cmd: "flag",
      category: "dinos",
      label: "No wild creatures except manual spawns",
      type: "bool",
      default: false,
      desc: "Prevents wild spawns except manual ones. Do not combine with the options above. Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "NoDinosExceptWaterSpawn",
      file: "cmd",
      cmd: "flag",
      category: "dinos",
      label: "No wild creatures except water spawns",
      type: "bool",
      default: false,
      desc: "Prevents wild spawns except water ones. Do not combine with the options above. Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "NoAI",
      file: "cmd",
      cmd: "flag",
      category: "dinos",
      label: "No creature AI",
      type: "bool",
      default: false,
      desc: "Creatures get no AI controller. Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "UnstasisDinoObstructionCheck",
      file: "cmd",
      cmd: "flag",
      category: "dinos",
      label: "Unstasis obstruction check",
      type: "bool",
      default: false,
      desc: "Should stop creatures from ghosting through meshes or structures when they wake from stasis. Undocumented by Wildcard.",
      advanced: true
    },
    // ---- breeding ----
    {
      key: "MatingIntervalMultiplier",
      file: "game",
      category: "breeding",
      label: "Mating interval",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.01,
      desc: "Scales the cooldown between matings. Inverse: lower = sooner (0.5 = 50% sooner).",
      advanced: false
    },
    {
      key: "MatingSpeedMultiplier",
      file: "game",
      category: "breeding",
      label: "Mating speed",
      type: "float",
      default: 1,
      min: 0,
      max: 100,
      step: 0.1,
      desc: "Scales how fast mating completes. 2 = half the time.",
      advanced: false
    },
    {
      key: "EggHatchSpeedMultiplier",
      file: "game",
      category: "breeding",
      label: "Egg hatch speed",
      type: "float",
      default: 1,
      min: 0,
      max: 100,
      step: 0.1,
      desc: "Scales how fast fertilised eggs hatch (and gestation). Higher = faster.",
      advanced: false
    },
    {
      key: "LayEggIntervalMultiplier",
      file: "game",
      category: "breeding",
      label: "Egg laying interval",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales the time between unfertilised eggs being laid. Higher = longer interval.",
      advanced: false
    },
    {
      key: "BabyMatureSpeedMultiplier",
      file: "game",
      category: "breeding",
      label: "Baby maturation speed",
      type: "float",
      default: 1,
      min: 0,
      max: 100,
      step: 0.1,
      desc: "Scales how fast babies grow up. Higher = faster.",
      advanced: false
    },
    {
      key: "BabyFoodConsumptionSpeedMultiplier",
      file: "game",
      category: "breeding",
      label: "Baby food consumption",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales how fast babies eat. Lower = less food used.",
      advanced: false
    },
    {
      key: "BabyCuddleIntervalMultiplier",
      file: "game",
      category: "breeding",
      label: "Imprint interval",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.01,
      desc: "Scales the time between imprint requests (8 hours at 1). Lower = more frequent requests and more imprint per maturation.",
      advanced: false
    },
    {
      key: "BabyCuddleGracePeriodMultiplier",
      file: "game",
      category: "breeding",
      label: "Imprint grace period",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales how long you can be late for a cuddle before imprinting quality starts to drop.",
      advanced: false
    },
    {
      key: "BabyCuddleLoseImprintQualitySpeedMultiplier",
      file: "game",
      category: "breeding",
      label: "Imprint loss speed",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales how fast imprinting quality drops after the grace period.",
      advanced: false
    },
    {
      key: "BabyImprintAmountMultiplier",
      file: "game",
      category: "breeding",
      label: "Imprint amount per cuddle",
      type: "float",
      default: 1,
      min: 0,
      max: 100,
      step: 0.1,
      desc: "Scales the imprint percentage gained per cuddle, for all species.",
      advanced: false
    },
    {
      key: "BabyImprintingStatScaleMultiplier",
      file: "game",
      category: "breeding",
      label: "Imprint stat bonus",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales how much imprinting quality boosts stats. 0 effectively disables the bonus.",
      advanced: false
    },
    {
      key: "AllowAnyoneBabyImprintCuddle",
      file: "gus",
      section: "ServerSettings",
      category: "breeding",
      label: "Anyone can cuddle",
      type: "bool",
      default: false,
      desc: "If true, anyone can care for a baby, not just the player who imprints on it.",
      advanced: false
    },
    {
      key: "DisableImprintDinoBuff",
      file: "gus",
      section: "ServerSettings",
      category: "breeding",
      label: "Disable imprint rider buff",
      type: "bool",
      default: false,
      desc: "If true, disables the damage/resistance bonus a creature gets when ridden by the player who imprinted it.",
      advanced: false
    },
    {
      key: "PreventMateBoost",
      file: "gus",
      section: "ServerSettings",
      category: "breeding",
      label: "Disable mate boost",
      type: "bool",
      default: false,
      desc: "If true, creatures do not get the mate boost buff.",
      advanced: false
    },
    {
      key: "bDisableDinoBreeding",
      file: "game",
      category: "breeding",
      label: "Disable breeding",
      type: "bool",
      default: false,
      desc: "If true, tames cannot be bred.",
      advanced: true
    },
    {
      key: "FreezeReaperPregnancy",
      file: "gus",
      section: "ServerSettings",
      category: "breeding",
      label: "Freeze Reaper pregnancy",
      type: "bool",
      default: false,
      desc: "If true, freezes the Reaper King pregnancy timer and XP gain. Undocumented by Wildcard.",
      advanced: true
    },
    // ---- structures ----
    {
      key: "TheMaxStructuresInRange",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Max structures in range",
      type: "int",
      default: 10500,
      min: 0,
      max: 1e5,
      step: 100,
      desc: "Maximum structures that can be built within a fixed (hard-coded) radius.",
      advanced: false
    },
    {
      key: "IgnoreLimitMaxStructuresInRangeTypeFlag",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Remove decorative structure limit",
      type: "bool",
      default: false,
      desc: "If true, removes the limit of 150 decorative structures (flags, signs, dermis, etc.).",
      advanced: true
    },
    {
      key: "StructureResistanceMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Structure resistance",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales the damage structures receive. Inverse: lower = tougher (0.5 = half damage taken).",
      advanced: false
    },
    {
      key: "StructureDamageMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Structure damage",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales the damage dealt by structures such as spike walls.",
      advanced: false
    },
    {
      key: "DisableStructureDecayPvE",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Disable structure decay in PvE",
      type: "bool",
      default: false,
      desc: "If true, player structures do not decay over time in PvE.",
      advanced: false
    },
    {
      key: "PvEStructureDecayPeriodMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Structure decay period",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales structure decay times (2 = twice as long). Works in PvP and PvE when decay is enabled.",
      advanced: false
    },
    {
      key: "FastDecayUnsnappedCoreStructures",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Fast decay for unsnapped core pieces",
      type: "bool",
      default: false,
      desc: "If true, unsnapped foundations, pillars, fences and Tek dedicated storage decay after FastDecayInterval.",
      advanced: true
    },
    {
      key: "FastDecayInterval",
      file: "game",
      category: "structures",
      label: "Fast decay interval",
      type: "int",
      default: 43200,
      min: 0,
      max: 2592e3,
      step: 3600,
      desc: 'Seconds before "fast decay" structures decay. Requires FastDecayUnsnappedCoreStructures.',
      advanced: true
    },
    {
      key: "OnlyDecayUnsnappedCoreStructures",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Only decay unsnapped core pieces",
      type: "bool",
      default: false,
      desc: "If true, only unsnapped core structures decay. Helps against pillar and foundation spam.",
      advanced: true
    },
    {
      key: "AutoDestroyStructures",
      file: "cmd",
      cmd: "flag",
      category: "structures",
      label: "Auto-destroy old structures",
      type: "bool",
      default: false,
      desc: "Enables auto-destruction of abandoned structures. Timing is set with AutoDestroyOldStructuresMultiplier.",
      advanced: true
    },
    {
      key: "AutoDestroyOldStructuresMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Auto-destroy timer",
      type: "float",
      default: 0,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Time with no tribe nearby before structures auto-destroy, as a multiple of their decay period. 1 enables it. Requires -AutoDestroyStructures.",
      advanced: true
    },
    {
      key: "OnlyAutoDestroyCoreStructures",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Only auto-destroy core pieces",
      type: "bool",
      default: false,
      desc: "If true, only core/foundation structures auto-destroy (things on them still go with them).",
      advanced: true
    },
    {
      key: "AlwaysAllowStructurePickup",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Always allow pickup",
      type: "bool",
      default: false,
      desc: "If true, removes the time limit on quick structure pickup.",
      advanced: false
    },
    {
      key: "StructurePickupTimeAfterPlacement",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Pickup window",
      type: "float",
      default: 30,
      min: 0,
      max: 3600,
      step: 1,
      desc: "Seconds after placement during which a structure can be quick-picked-up.",
      advanced: false
    },
    {
      key: "StructurePickupHoldDuration",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Pickup hold time",
      type: "float",
      default: 0.5,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Seconds to hold for quick pickup. 0 = instant.",
      advanced: false
    },
    {
      key: "ForceAllStructureLocking",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Lock structures by default",
      type: "bool",
      default: false,
      desc: "If true, all structures are locked by default.",
      advanced: false
    },
    {
      key: "EnableExtraStructurePreventionVolumes",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Extra no-build zones",
      type: "bool",
      default: false,
      desc: "If true, blocks building in some resource-rich areas, such as around the major mountains on The Island.",
      advanced: false
    },
    {
      key: "bIgnoreStructuresPreventionVolumes",
      file: "game",
      category: "structures",
      label: "Ignore no-build zones",
      type: "bool",
      default: false,
      desc: "If true, allows building where it is normally blocked, such as near obelisks.",
      advanced: true
    },
    {
      key: "PvEAllowStructuresAtSupplyDrops",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Build near supply drops in PvE",
      type: "bool",
      default: false,
      desc: "If true, allows building near supply drop points in PvE.",
      advanced: false
    },
    {
      key: "StructurePreventResourceRadiusMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Structure resource block radius",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Same as ResourceNoReplenishRadiusStructures in Game.ini; both are applied if set.",
      advanced: true
    },
    {
      key: "bDisableStructurePlacementCollision",
      file: "game",
      category: "structures",
      label: "Disable placement collision",
      type: "bool",
      default: false,
      desc: "If true, structures can clip into terrain.",
      advanced: false
    },
    {
      key: "StructureDamageRepairCooldown",
      file: "game",
      category: "structures",
      label: "Repair cooldown after damage",
      type: "int",
      default: 180,
      min: 0,
      max: 3600,
      step: 10,
      desc: "Seconds after taking damage before a structure can be repaired. 0 disables the cooldown.",
      advanced: false
    },
    {
      key: "OverrideStructurePlatformPrevention",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Turrets on platforms",
      type: "bool",
      default: false,
      desc: "If true, turrets and spike structures can be built and work on platform saddles.",
      advanced: false
    },
    {
      key: "PerPlatformMaxStructuresMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Platform structure limit",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales the maximum number of structures allowed on platform saddles and rafts.",
      advanced: false
    },
    {
      key: "PlatformSaddleBuildAreaBoundsMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Platform build area",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales how far from a platform structures can be placed.",
      advanced: false
    },
    {
      key: "MaxPlatformSaddleStructureLimit",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Max platform saddles on map",
      type: "int",
      default: 75,
      min: 0,
      max: 1e3,
      step: 1,
      desc: "Maximum number of platform saddles and rafts on the whole map.",
      advanced: true
    },
    {
      key: "MaxGateFrameOnSaddles",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Max gateways on platform saddles",
      type: "int",
      default: 0,
      min: 0,
      max: 20,
      step: 1,
      desc: "Maximum gateways per platform saddle. 0 = none allowed. Not retroactive.",
      advanced: true
    },
    {
      key: "bAllowPlatformSaddleMultiFloors",
      file: "game",
      category: "structures",
      label: "Multi-floor platforms",
      type: "bool",
      default: false,
      desc: "If true, platform saddles can have multiple floors.",
      advanced: true
    },
    {
      key: "bFlyerPlatformAllowUnalignedDinoBasing",
      file: "game",
      category: "structures",
      label: "Non-allied creatures on flying platforms",
      type: "bool",
      default: false,
      desc: "If true, any non-allied tame can stand on flying Quetzal platforms.",
      advanced: true
    },
    {
      key: "AllowCryoFridgeOnSaddle",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Cryofridge on saddles",
      type: "bool",
      default: false,
      desc: "If true, Cryofridges can be built on platform saddles and rafts.",
      advanced: false
    },
    {
      key: "MaxTrainCars",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Max train cars",
      type: "int",
      default: 8,
      min: 1,
      max: 50,
      step: 1,
      desc: "Maximum number of carts per train.",
      advanced: true
    },
    {
      key: "bLimitTurretsInRange",
      file: "game",
      category: "structures",
      label: "Limit turrets in range",
      type: "bool",
      default: true,
      desc: "If false, removes the limit on automated turrets (including Plant Species X) in an area.",
      advanced: false
    },
    {
      key: "LimitTurretsNum",
      file: "game",
      category: "structures",
      label: "Turret limit",
      type: "int",
      default: 100,
      min: 0,
      max: 1e3,
      step: 1,
      desc: "Maximum number of turrets in the area set by LimitTurretsRange.",
      advanced: false
    },
    {
      key: "LimitTurretsRange",
      file: "game",
      category: "structures",
      label: "Turret limit range",
      type: "float",
      default: 1e4,
      min: 0,
      max: 1e5,
      step: 500,
      desc: "Radius in Unreal units used for the turret limit.",
      advanced: true
    },
    {
      key: "bHardLimitTurretsInRange",
      file: "game",
      category: "structures",
      label: "Retroactive turret limit",
      type: "bool",
      default: false,
      desc: "If true, the turret limit is applied retroactively to existing turrets.",
      advanced: true
    },
    {
      key: "DinoTurretDamageMultiplier",
      file: "game",
      category: "structures",
      label: "Turret damage to creatures",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales the damage turrets deal to creatures.",
      advanced: false
    },
    {
      key: "bPassiveDefensesDamageRiderlessDinos",
      file: "game",
      category: "structures",
      label: "Spikes hit riderless creatures",
      type: "bool",
      default: false,
      desc: "If true, spike walls damage wild and riderless creatures.",
      advanced: true
    },
    {
      key: "LimitGeneratorsNum",
      file: "game",
      category: "structures",
      label: "Generator limit",
      type: "int",
      default: 3,
      min: 0,
      max: 100,
      step: 1,
      desc: "Maximum generators in the area set by LimitGeneratorsRange.",
      advanced: true
    },
    {
      key: "LimitGeneratorsRange",
      file: "game",
      category: "structures",
      label: "Generator limit range",
      type: "int",
      default: 15e3,
      min: 0,
      max: 1e5,
      step: 500,
      desc: "Radius in Unreal units used for the generator limit.",
      advanced: true
    },
    {
      key: "MaxStructuresInSmallRadius",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Max structures in small radius",
      type: "int",
      default: 0,
      min: 0,
      max: 1e3,
      step: 1,
      desc: "Maximum structures within RadiusStructuresInSmallRadius of the player. 0 = disabled (official uses 40). Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "RadiusStructuresInSmallRadius",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Small radius size",
      type: "float",
      default: 0,
      min: 0,
      max: 1e4,
      step: 25,
      desc: "Radius in Unreal units used by MaxStructuresInSmallRadius (official uses 225). Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "LimitBunkersPerTribe",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Limit bunkers per tribe",
      type: "bool",
      default: true,
      desc: "If true, the number of bunkers per tribe is limited to LimitBunkersPerTribeNum.",
      advanced: false
    },
    {
      key: "LimitBunkersPerTribeNum",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Bunkers per tribe",
      type: "int",
      default: 3,
      min: 0,
      max: 100,
      step: 1,
      desc: "Maximum bunkers per tribe when LimitBunkersPerTribe is true.",
      advanced: false
    },
    {
      key: "MinDistanceBetweenBunkers",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Minimum bunker spacing",
      type: "float",
      default: 3e3,
      min: 0,
      max: 1e5,
      step: 100,
      desc: "Minimum distance between bunkers, in Unreal units.",
      advanced: true
    },
    {
      key: "AllowBunkersInPreventionZones",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Bunkers in no-build zones",
      type: "bool",
      default: false,
      desc: "If true, bunkers can be placed in structure prevention zones.",
      advanced: true
    },
    {
      key: "AllowBunkerModulesInPreventionZones",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Bunker modules in no-build zones",
      type: "bool",
      default: false,
      desc: "If true, bunker modules can be placed in structure prevention zones.",
      advanced: true
    },
    {
      key: "AllowBunkerModulesAboveGround",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Bunker modules above ground",
      type: "bool",
      default: false,
      desc: "If true, bunker modules can be placed above ground.",
      advanced: true
    },
    {
      key: "AllowRidingDinosInsideBunkers",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Ride creatures in bunkers",
      type: "bool",
      default: true,
      desc: "If false, creatures cannot be ridden inside bunkers.",
      advanced: true
    },
    {
      key: "AllowDinoAIInsideBunkers",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Creature AI in bunkers",
      type: "bool",
      default: true,
      desc: "If false, creature AI is disabled inside bunkers.",
      advanced: true
    },
    {
      key: "EnemyAccessBunkerHPThreshold",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Bunker enemy access threshold",
      type: "float",
      default: 0.25,
      min: 0,
      max: 1,
      step: 0.05,
      desc: "Fraction of health (0.25 = 25%) below which enemies can access a bunker.",
      advanced: true
    },
    {
      key: "BunkerUnderHPThresholdDmgMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "structures",
      label: "Bunker damage below threshold",
      type: "float",
      default: 0.05,
      min: 0,
      max: 1,
      step: 0.01,
      desc: "Damage multiplier for a bunker once it is below EnemyAccessBunkerHPThreshold.",
      advanced: true
    },
    // ---- items ----
    {
      key: "ItemStackSizeMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "items",
      label: "Stack size",
      type: "float",
      default: 1,
      min: 1,
      max: 100,
      step: 1,
      desc: "Scales all item stack sizes, except items that stack to 1 by default.",
      advanced: false
    },
    {
      key: "GlobalSpoilingTimeMultiplier",
      file: "game",
      category: "items",
      label: "Spoil time",
      type: "float",
      default: 1,
      min: 0,
      max: 100,
      step: 0.1,
      desc: "Scales how long perishables last. Higher = slower spoiling.",
      advanced: false
    },
    {
      key: "ClampItemSpoilingTimes",
      file: "gus",
      section: "ServerSettings",
      category: "items",
      label: "Clamp spoil times",
      type: "bool",
      default: false,
      desc: "If true, clamps all spoil times to the item maximum. Cleans up infinite-spoil exploits; may conflict with mods.",
      advanced: true
    },
    {
      key: "GlobalItemDecompositionTimeMultiplier",
      file: "game",
      category: "items",
      label: "Dropped item lifetime",
      type: "float",
      default: 1,
      min: 0,
      max: 100,
      step: 0.1,
      desc: "Scales how long dropped items and loot bags last. Higher = longer.",
      advanced: false
    },
    {
      key: "SupplyCrateLootQualityMultiplier",
      file: "game",
      category: "items",
      label: "Supply crate loot quality",
      type: "float",
      default: 1,
      min: 1,
      max: 5,
      step: 0.1,
      desc: "Scales the quality of items in supply crates (1 to 5). Also depends on difficulty.",
      advanced: false
    },
    {
      key: "FishingLootQualityMultiplier",
      file: "game",
      category: "items",
      label: "Fishing loot quality",
      type: "float",
      default: 1,
      min: 1,
      max: 5,
      step: 0.1,
      desc: "Scales the quality of fishing loot (1 to 5).",
      advanced: false
    },
    {
      key: "bDisableLootCrates",
      file: "game",
      category: "items",
      label: "Disable loot crates",
      type: "bool",
      default: false,
      desc: "If true, loot crates do not spawn (artifact crates still do).",
      advanced: true
    },
    {
      key: "AllowCrateSpawnsOnTopOfStructures",
      file: "gus",
      section: "ServerSettings",
      category: "items",
      label: "Supply drops on structures",
      type: "bool",
      default: false,
      desc: "If true, supply drops can land on top of structures instead of being blocked.",
      advanced: true
    },
    {
      key: "ClampItemStats",
      file: "gus",
      section: "ServerSettings",
      category: "items",
      label: "Clamp item stats",
      type: "bool",
      default: false,
      desc: "If true, enables item stat clamping set with ItemStatClamps in Game.ini.",
      advanced: true
    },
    {
      key: "CraftingSkillBonusMultiplier",
      file: "game",
      category: "items",
      label: "Crafting skill bonus",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales the bonus from the Crafting Skill stat.",
      advanced: false
    },
    {
      key: "bAllowCustomRecipes",
      file: "game",
      category: "items",
      label: "Custom recipes",
      type: "bool",
      default: true,
      desc: "If false, disables custom cooking and recipe crafting.",
      advanced: true
    },
    {
      key: "CustomRecipeEffectivenessMultiplier",
      file: "game",
      category: "items",
      label: "Custom recipe effectiveness",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales the effectiveness of custom recipes.",
      advanced: false
    },
    {
      key: "CustomRecipeSkillMultiplier",
      file: "game",
      category: "items",
      label: "Custom recipe skill effect",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales how much the crafting skill affects custom recipes.",
      advanced: false
    },
    {
      key: "GlobalPoweredBatteryDurabilityDecreasePerSecond",
      file: "game",
      category: "items",
      label: "Battery drain rate",
      type: "float",
      default: 3,
      min: 0,
      max: 100,
      step: 0.1,
      desc: "Charge batteries lose this much durability per second in powered devices.",
      advanced: true
    },
    {
      key: "FuelConsumptionIntervalMultiplier",
      file: "game",
      category: "items",
      label: "Fuel consumption interval",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales the interval between fuel consumption. Higher = fuel lasts longer.",
      advanced: false
    },
    {
      key: "bDisableWirelessCrafting",
      file: "game",
      category: "items",
      label: "Disable wireless crafting",
      type: "bool",
      default: false,
      desc: "If true, crafting cannot pull resources from Tek dedicated storage.",
      advanced: false
    },
    {
      key: "bDisableWirelessCraftingForPlayers",
      file: "game",
      category: "items",
      label: "Disable wireless crafting for players",
      type: "bool",
      default: false,
      desc: "If true, wireless crafting is disabled from the player inventory.",
      advanced: true
    },
    {
      key: "bDisableWirelessCraftingForDinos",
      file: "game",
      category: "items",
      label: "Disable wireless crafting for creatures",
      type: "bool",
      default: false,
      desc: "If true, wireless crafting is disabled from creature inventories.",
      advanced: true
    },
    {
      key: "bDisableWirelessCraftingForStructures",
      file: "game",
      category: "items",
      label: "Disable wireless crafting for structures",
      type: "bool",
      default: false,
      desc: "If true, wireless crafting is disabled from structure inventories.",
      advanced: true
    },
    {
      key: "WirelessCraftingRangeOverride",
      file: "game",
      category: "items",
      label: "Wireless crafting range",
      type: "int",
      default: 3e3,
      min: 0,
      max: 5e4,
      step: 100,
      desc: "Range in Unreal units of wireless crafting from Tek dedicated storage.",
      advanced: true
    },
    {
      key: "LimitNonPlayerDroppedItemsCount",
      file: "game",
      category: "items",
      label: "Dropped item limit",
      type: "int",
      default: 0,
      min: 0,
      max: 1e4,
      step: 10,
      desc: "Maximum non-player dropped items in the area set by LimitNonPlayerDroppedItemsRange. 0 = no limit (official uses 600).",
      advanced: true
    },
    {
      key: "LimitNonPlayerDroppedItemsRange",
      file: "game",
      category: "items",
      label: "Dropped item limit range",
      type: "int",
      default: 0,
      min: 0,
      max: 1e5,
      step: 100,
      desc: "Radius in Unreal units for the dropped item limit (official uses 1600).",
      advanced: true
    },
    {
      key: "BloodforgeReinforceExtraDurability",
      file: "gus",
      section: "ServerSettings",
      category: "items",
      label: "Bloodforge extra durability",
      type: "float",
      default: 0.3,
      min: 0,
      max: 10,
      step: 0.05,
      desc: "Extra durability added when an item is reinforced at the Bloodforge (0.3 = +30%).",
      advanced: true
    },
    {
      key: "BloodforgeReinforceResourceCostMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "items",
      label: "Bloodforge resource cost",
      type: "float",
      default: 3,
      min: 0,
      max: 20,
      step: 0.1,
      desc: "Scales the resource cost of reinforcing items at the Bloodforge.",
      advanced: true
    },
    {
      key: "BloodforgeReinforceSpeedMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "items",
      label: "Bloodforge reinforce speed",
      type: "float",
      default: 0.1,
      min: 0,
      max: 10,
      step: 0.05,
      desc: "Scales how fast items are reinforced at the Bloodforge.",
      advanced: true
    },
    // ---- pvp ----
    {
      key: "serverPVE",
      file: "gus",
      section: "ServerSettings",
      category: "pvp",
      label: "PvE mode",
      type: "bool",
      default: false,
      desc: "If true, disables PvP and runs the server in PvE mode.",
      advanced: false
    },
    {
      key: "PreventOfflinePvP",
      file: "gus",
      section: "ServerSettings",
      category: "pvp",
      label: "Offline raid protection",
      type: "bool",
      default: false,
      desc: "If true, a tribe's characters, tames and structures become invulnerable when all members are offline. Works in PvE and PvP.",
      advanced: false
    },
    {
      key: "PreventOfflinePvPInterval",
      file: "gus",
      section: "ServerSettings",
      category: "pvp",
      label: "Offline raid protection delay",
      type: "float",
      default: 0,
      min: 0,
      max: 86400,
      step: 60,
      desc: "Seconds after the last member logs off before protection starts. Use a whole number.",
      advanced: false
    },
    {
      key: "PreventOfflinePvPConnectionInvincibleInterval",
      file: "game",
      category: "pvp",
      label: "Login invulnerability",
      type: "float",
      default: 5,
      min: 0,
      max: 600,
      step: 1,
      desc: "Seconds a player cannot take damage after logging in.",
      advanced: true
    },
    {
      key: "bDisableFriendlyFire",
      file: "game",
      category: "pvp",
      label: "Disable friendly fire (PvP)",
      type: "bool",
      default: false,
      desc: "If true, tribe mates, tames and structures cannot damage each other.",
      advanced: false
    },
    {
      key: "bPvEDisableFriendlyFire",
      file: "game",
      category: "pvp",
      label: "Disable friendly fire (PvE)",
      type: "bool",
      default: false,
      desc: "If true, disables friendly fire on PvE servers.",
      advanced: false
    },
    {
      key: "bPvEAllowTribeWar",
      file: "game",
      category: "pvp",
      label: "Allow tribe wars in PvE",
      type: "bool",
      default: true,
      desc: "If false, tribes cannot declare war on each other in PvE.",
      advanced: false
    },
    {
      key: "bPvEAllowTribeWarCancel",
      file: "game",
      category: "pvp",
      label: "Allow tribe war cancel",
      type: "bool",
      default: false,
      desc: "If true, an agreed war can be cancelled before it starts.",
      advanced: true
    },
    {
      key: "bIncreasePvPRespawnInterval",
      file: "game",
      category: "pvp",
      label: "PvP respawn penalty",
      type: "bool",
      default: true,
      desc: "If false, disables the extra respawn time when a player is killed repeatedly by a team in PvP.",
      advanced: false
    },
    {
      key: "IncreasePvPRespawnIntervalBaseAmount",
      file: "game",
      category: "pvp",
      label: "PvP respawn penalty base",
      type: "float",
      default: 60,
      min: 0,
      max: 3600,
      step: 5,
      desc: "Extra respawn time in seconds. Requires bIncreasePvPRespawnInterval.",
      advanced: true
    },
    {
      key: "IncreasePvPRespawnIntervalCheckPeriod",
      file: "game",
      category: "pvp",
      label: "PvP respawn penalty window",
      type: "float",
      default: 300,
      min: 0,
      max: 3600,
      step: 10,
      desc: "Seconds within which repeated deaths raise the respawn penalty. Requires bIncreasePvPRespawnInterval.",
      advanced: true
    },
    {
      key: "IncreasePvPRespawnIntervalMultiplier",
      file: "game",
      category: "pvp",
      label: "PvP respawn penalty scaling",
      type: "float",
      default: 2,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Multiplier applied to the penalty for each repeated death. Requires bIncreasePvPRespawnInterval.",
      advanced: true
    },
    {
      key: "PvPDinoDecay",
      file: "gus",
      section: "ServerSettings",
      category: "pvp",
      label: "Tame decay in PvP",
      type: "bool",
      default: false,
      desc: "If true, tames decay in PvP while offline raid protection is active.",
      advanced: false
    },
    {
      key: "PvPStructureDecay",
      file: "gus",
      section: "ServerSettings",
      category: "pvp",
      label: "Structure decay in PvP",
      type: "bool",
      default: false,
      desc: "If true, structures decay in PvP while offline raid protection is active.",
      advanced: false
    },
    {
      key: "AllowCaveBuildingPvE",
      file: "gus",
      section: "ServerSettings",
      category: "pvp",
      label: "Cave building in PvE",
      type: "bool",
      default: false,
      desc: "If true, allows building in caves in PvE.",
      advanced: false
    },
    {
      key: "AllowCaveBuildingPvP",
      file: "gus",
      section: "ServerSettings",
      category: "pvp",
      label: "Cave building in PvP",
      type: "bool",
      default: true,
      desc: "If false, prevents building in caves in PvP.",
      advanced: false
    },
    {
      key: "PvPZoneStructureDamageMultiplier",
      file: "game",
      category: "pvp",
      label: "Cave structure damage",
      type: "float",
      default: 6,
      min: 0,
      max: 20,
      step: 0.1,
      desc: "Scales damage to structures in or near caves. 1 = same as on the surface.",
      advanced: false
    },
    {
      key: "bAutoPvETimer",
      file: "game",
      category: "pvp",
      label: "Scheduled PvE",
      type: "bool",
      default: false,
      desc: "If true, the server switches to PvE between AutoPvEStartTimeSeconds and AutoPvEStopTimeSeconds.",
      advanced: true
    },
    {
      key: "bAutoPvEUseSystemTime",
      file: "game",
      category: "pvp",
      label: "Scheduled PvE uses real time",
      type: "bool",
      default: false,
      desc: "If true, the PvE schedule uses the server system clock instead of in-game time.",
      advanced: true
    },
    {
      key: "AutoPvEStartTimeSeconds",
      file: "game",
      category: "pvp",
      label: "Scheduled PvE start",
      type: "float",
      default: 0,
      min: 0,
      max: 86400,
      step: 60,
      desc: "Time of day in seconds (0 to 86400) when PvE starts. Requires bAutoPvETimer.",
      advanced: true
    },
    {
      key: "AutoPvEStopTimeSeconds",
      file: "game",
      category: "pvp",
      label: "Scheduled PvE end",
      type: "float",
      default: 0,
      min: 0,
      max: 86400,
      step: 60,
      desc: "Time of day in seconds (0 to 86400) when PvE ends. Requires bAutoPvETimer.",
      advanced: true
    },
    {
      key: "AllowMultipleAttachedC4",
      file: "gus",
      section: "ServerSettings",
      category: "pvp",
      label: "Multiple C4 per creature",
      type: "bool",
      default: false,
      desc: "If true, more than one C4 can be attached to a creature.",
      advanced: true
    },
    {
      key: "IgnorePVPMountedWeaponryRestrictions",
      file: "gus",
      section: "ServerSettings",
      category: "pvp",
      label: "Weapons on restricted mounts in PvP",
      type: "bool",
      default: false,
      desc: "If true, riders of Rhyniognatha, Megalania, Rock Drake and Ravager can use weapons on PvP servers.",
      advanced: true
    },
    // ---- tribes ----
    {
      key: "MaxNumberOfPlayersInTribe",
      file: "game",
      category: "tribes",
      label: "Max tribe size",
      type: "int",
      default: 0,
      min: 0,
      max: 500,
      step: 1,
      desc: "Maximum players per tribe. 0 = unlimited, 1 effectively disables tribes.",
      advanced: false
    },
    {
      key: "PreventTribeAlliances",
      file: "gus",
      section: "ServerSettings",
      category: "tribes",
      label: "Disable alliances",
      type: "bool",
      default: false,
      desc: "If true, tribes cannot form alliances.",
      advanced: false
    },
    {
      key: "MaxTribeLogs",
      file: "game",
      category: "tribes",
      label: "Tribe log entries",
      type: "int",
      default: 400,
      min: 0,
      max: 5e3,
      step: 50,
      desc: "Number of tribe log entries kept per tribe.",
      advanced: false
    },
    {
      key: "TribeLogDestroyedEnemyStructures",
      file: "gus",
      section: "ServerSettings",
      category: "tribes",
      label: "Log destroyed enemy structures",
      type: "bool",
      default: false,
      desc: "If true, destroying enemy structures is shown in the tribe log.",
      advanced: true
    },
    {
      key: "AllowHideDamageSourceFromLogs",
      file: "gus",
      section: "ServerSettings",
      category: "tribes",
      label: "Hide damage source in logs",
      type: "bool",
      default: true,
      desc: "If false, tribe logs show what caused damage.",
      advanced: true
    },
    {
      key: "TribeNameChangeCooldown",
      file: "gus",
      section: "ServerSettings",
      category: "tribes",
      label: "Tribe rename cooldown",
      type: "float",
      default: 15,
      min: 0,
      max: 1e5,
      step: 5,
      desc: "Minutes between tribe name changes.",
      advanced: false
    },
    {
      key: "TribeSlotReuseCooldown",
      file: "game",
      category: "tribes",
      label: "Tribe slot reuse cooldown",
      type: "float",
      default: 0,
      min: 0,
      max: 604800,
      step: 60,
      desc: "Seconds a slot stays locked after a member leaves (3600 = 1 hour).",
      advanced: true
    },
    {
      key: "TribeMergeAllowed",
      file: "gus",
      section: "ServerSettings",
      category: "tribes",
      label: "Allow tribe merges",
      type: "bool",
      default: true,
      desc: "If false, tribes cannot merge. Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "TribeMergeCooldown",
      file: "gus",
      section: "ServerSettings",
      category: "tribes",
      label: "Tribe merge cooldown",
      type: "float",
      default: 0,
      min: 0,
      max: 604800,
      step: 60,
      desc: "Seconds between tribe merges (official uses 86400). Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "PreventOutOfTribePinCodeUse",
      file: "gus",
      section: "ServerSettings",
      category: "tribes",
      label: "Block PINs for non-members",
      type: "bool",
      default: false,
      desc: "If true, players outside the tribe cannot use PIN codes on doors, storage, etc. Undocumented by Wildcard.",
      advanced: true
    },
    {
      key: "TribeTowerBonusMultiplier",
      file: "game",
      category: "tribes",
      label: "Tribe Tower bonus",
      type: "float",
      default: 2,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Multiplier for the Tribe Tower bonus.",
      advanced: true
    },
    // ---- world ----
    {
      key: "CropGrowthSpeedMultiplier",
      file: "game",
      category: "world",
      label: "Crop growth speed",
      type: "float",
      default: 1,
      min: 0,
      max: 100,
      step: 0.1,
      desc: "Scales how fast crops grow in plots. Higher = faster.",
      advanced: false
    },
    {
      key: "CropDecaySpeedMultiplier",
      file: "game",
      category: "world",
      label: "Crop decay speed",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales how fast crops decay in plots.",
      advanced: false
    },
    {
      key: "PoopIntervalMultiplier",
      file: "game",
      category: "world",
      label: "Poop interval",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales how often survivors can poop. Higher = less often.",
      advanced: false
    },
    {
      key: "HairGrowthSpeedMultiplier",
      file: "game",
      category: "world",
      label: "Hair growth speed",
      type: "float",
      default: 0,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales hair growth. 0 (the ASA default) disables growth.",
      advanced: false
    },
    {
      key: "GlobalCorpseDecompositionTimeMultiplier",
      file: "game",
      category: "world",
      label: "Corpse lifetime",
      type: "float",
      default: 1,
      min: 0,
      max: 100,
      step: 0.1,
      desc: "Scales how long player and creature corpses last. Higher = longer.",
      advanced: false
    },
    {
      key: "UseCorpseLifeSpanMultiplier",
      file: "game",
      category: "world",
      label: "Corpse and death box lifespan",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales the lifespan of corpses and dropped death boxes.",
      advanced: true
    },
    {
      key: "BaseTemperatureMultiplier",
      file: "game",
      category: "world",
      label: "Base temperature",
      type: "float",
      default: 1,
      min: 0,
      max: 5,
      step: 0.05,
      desc: "Scales the map base temperature. Lower = colder, higher = hotter.",
      advanced: true
    },
    {
      key: "RandomSupplyCratePoints",
      file: "gus",
      section: "ServerSettings",
      category: "world",
      label: "Random supply drop locations",
      type: "bool",
      default: false,
      desc: "If true, supply drops appear at random locations. Can make Ragnarok artifacts inaccessible.",
      advanced: true
    },
    {
      key: "AdjustableMutagenSpawnDelayMultiplier",
      file: "game",
      category: "world",
      label: "Mutagen spawn delay",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales the Mutagen spawn interval (8 hours on dedicated servers). Higher = rarer.",
      advanced: true
    },
    {
      key: "WorldBossKingKaijuSpawnTime",
      file: "gus",
      section: "ServerSettings",
      category: "world",
      label: "King Titan spawn time",
      type: "string",
      default: "19:00:00",
      desc: "Time (HH:MM:SS, in UTC) when the wandering King Titan spawns.",
      advanced: true
    },
    {
      key: "UseAstraeosTraversalBuff",
      file: "gus",
      section: "ServerSettings",
      category: "world",
      label: "Astraeos biome teleport",
      type: "bool",
      default: true,
      desc: "If true, enables the Astraeos biome teleport by holding R.",
      advanced: true
    },
    {
      key: "ValgueroMemorialEntries",
      file: "game",
      category: "world",
      label: "Valguero memorial names",
      type: "string",
      default: "",
      desc: "Names shown on the Valguero Memorial, separated by semicolons with no spaces (Name1;Name2;).",
      advanced: true
    },
    {
      key: "OutpostSigilRewardMultiplier",
      file: "gus",
      section: "ServerSettings",
      category: "world",
      label: "Outpost sigil rewards",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales the sigils rewarded by outpost missions.",
      advanced: true
    },
    {
      key: "BaseHexagonRewardMultiplier",
      file: "game",
      category: "world",
      label: "Hexagon rewards",
      type: "float",
      default: 1,
      min: 0,
      max: 100,
      step: 0.1,
      desc: "Scales hexagon rewards from missions. Also scales Club ARK token rewards.",
      advanced: true
    },
    {
      key: "HexagonCostMultiplier",
      file: "game",
      category: "world",
      label: "Hexagon store prices",
      type: "float",
      default: 1,
      min: 0,
      max: 10,
      step: 0.1,
      desc: "Scales hexagon store prices. Also scales Club ARK token prices.",
      advanced: true
    },
    {
      key: "MaxHexagonsPerCharacter",
      file: "gus",
      section: "ServerSettings",
      category: "world",
      label: "Max hexagons per character",
      type: "int",
      default: 2e9,
      min: 0,
      max: 2e9,
      step: 1e5,
      desc: "Maximum hexagons a character can hold (official uses 2500000).",
      advanced: true
    },
    {
      key: "bDisableHexagonStore",
      file: "game",
      category: "world",
      label: "Disable hexagon store",
      type: "bool",
      default: false,
      desc: "If true, disables the Genesis hexagon store.",
      advanced: true
    },
    {
      key: "bHexStoreAllowOnlyEngramTradeOption",
      file: "game",
      category: "world",
      label: "Hexagon store engrams only",
      type: "bool",
      default: false,
      desc: "If true, only engrams can be bought from the hexagon store.",
      advanced: true
    },
    {
      key: "bDisableGenesisMissions",
      file: "game",
      category: "world",
      label: "Disable Genesis missions",
      type: "bool",
      default: false,
      desc: "If true, disables missions on Genesis.",
      advanced: true
    },
    {
      key: "bGenesisUseStructuresPreventionVolumes",
      file: "game",
      category: "world",
      label: "No building in Genesis mission areas",
      type: "bool",
      default: false,
      desc: "If true, blocks building in mission areas on Genesis: Part 1.",
      advanced: true
    },
    {
      key: "AllowTekSuitPowersInGenesis",
      file: "gus",
      section: "ServerSettings",
      category: "world",
      label: "TEK suit powers on Genesis",
      type: "bool",
      default: false,
      desc: "If true, TEK suit powers work on Genesis: Part 1.",
      advanced: true
    },
    // ---- engrams ----
    {
      key: "bAllowUnlimitedRespecs",
      file: "game",
      category: "engrams",
      label: "Unlimited Mindwipe respecs",
      type: "bool",
      default: false,
      desc: "If true, Mindwipe Tonic can be used without the 24-hour cooldown.",
      advanced: false
    },
    {
      key: "bAutoUnlockAllEngrams",
      file: "game",
      category: "engrams",
      label: "Unlock all engrams",
      type: "bool",
      default: false,
      desc: "If true, every engram is unlocked automatically. Ignores OverrideEngramEntries and OverrideNamedEngramEntries.",
      advanced: false
    },
    {
      key: "bOnlyAllowSpecifiedEngrams",
      file: "game",
      category: "engrams",
      label: "Only allow listed engrams",
      type: "bool",
      default: false,
      desc: "If true, engrams not listed in OverrideEngramEntries or OverrideNamedEngramEntries are hidden and their items removed.",
      advanced: true
    }
  ];

  // js/catalog.js
  var CATEGORIES = [
    { id: "server", label: "Server", desc: "Name, passwords, player slots, RCON and the message of the day." },
    { id: "launch", label: "Launch options", desc: "Map, port and the options that only work on the command line." },
    { id: "general", label: "Gameplay", desc: "Difficulty, day and night, HUD and general rules." },
    { id: "rates", label: "Rates", desc: "XP, harvesting, taming and resource respawn." },
    { id: "players", label: "Players", desc: "Survivor damage, resistance, drain and recovery." },
    { id: "dinos", label: "Dinos", desc: "Wild and tamed creatures, tame limits, flyers and cryopods." },
    { id: "breeding", label: "Breeding", desc: "Mating, eggs, maturation and imprinting." },
    { id: "structures", label: "Structures", desc: "Building limits, decay, pickup, platforms and turrets." },
    { id: "items", label: "Items & loot", desc: "Stack sizes, spoiling, loot quality and crafting." },
    { id: "pvp", label: "PvP & PvE", desc: "Game mode, offline raid protection and friendly fire." },
    { id: "tribes", label: "Tribes", desc: "Tribe size, alliances and tribe logs." },
    { id: "world", label: "World", desc: "Crops, corpses, bosses and world events." },
    { id: "engrams", label: "Engrams", desc: "Engram points, respecs and explorer notes." }
  ];
  var TOOL_PAGES = [
    { id: "stats", label: "Stat multipliers", desc: "Per-level and base stat multipliers for survivors and creatures, written to Game.ini." },
    { id: "lists", label: "Class overrides", desc: "Per-resource and per-species multipliers, creature swaps and engram unlocks, written to Game.ini." },
    { id: "custom", label: "Custom lines", desc: "Anything the builder does not cover. These lines are added to the files as they are." }
  ];
  var PAGES = [...CATEGORIES, ...TOOL_PAGES];
  var FILES = {
    gus: { name: "GameUserSettings.ini", short: "GUS" },
    game: { name: "Game.ini", short: "Game.ini" },
    cmd: { name: "Command line", short: "Launch" }
  };
  var TYPE_DEFAULT = { bool: false, int: 0, float: 0 };
  var categoryIds = new Set(CATEGORIES.map((c) => c.id));
  var SETTINGS2 = [];
  {
    const seen = /* @__PURE__ */ new Set();
    for (const raw of SETTINGS) {
      if (!raw || !raw.key) continue;
      const lower = raw.key.toLowerCase();
      if (seen.has(lower)) continue;
      seen.add(lower);
      const type = raw.type || "string";
      SETTINGS2.push({
        ...raw,
        type,
        file: raw.file || "gus",
        section: (raw.file || "gus") === "gus" ? raw.section || "ServerSettings" : void 0,
        category: categoryIds.has(raw.category) ? raw.category : "general",
        label: raw.label || raw.key,
        default: raw.default ?? TYPE_DEFAULT[type] ?? ""
      });
    }
  }
  var BY_KEY = new Map(SETTINGS2.map((s) => [s.key.toLowerCase(), s]));
  var findSetting = (key) => BY_KEY.get(String(key).toLowerCase());
  var settingsIn = (category) => SETTINGS2.filter((s) => s.category === category);
  var MANAGED_KEYS = /* @__PURE__ */ new Set([
    "sessionname",
    "serverpassword",
    "serveradminpassword",
    "spectatorpassword",
    "rconenabled",
    "rconport",
    "maxplayers",
    "winlivemaxplayers",
    "mods",
    "serverplatform",
    "clusterid",
    "clusterdiroverride"
  ]);
  var isManaged = (setting) => MANAGED_KEYS.has(setting.key.toLowerCase());
  var STATS = [
    "Health",
    "Stamina",
    "Torpidity",
    "Oxygen",
    "Food",
    "Water",
    "Temperature",
    "Weight",
    "Melee damage",
    "Movement speed",
    "Fortitude",
    "Crafting skill"
  ];
  var ones = () => Array(12).fill(1);
  var CREATURE_UNUSED = [5, 6, 10, 11];
  var STAT_TABLES = [
    {
      key: "PerLevelStatsMultiplier_Player",
      label: "Survivor, per level",
      desc: "How much a survivor gains each time a point goes into the stat.",
      defaults: ones(),
      ignored: []
    },
    {
      key: "PlayerBaseStatMultipliers",
      label: "Survivor, base",
      desc: "Scales the stat a fresh survivor starts with.",
      defaults: ones(),
      ignored: [6, 8, 9, 10, 11]
    },
    {
      key: "PerLevelStatsMultiplier_DinoWild",
      label: "Wild, per level",
      desc: "Stat gained per level by wild creatures.",
      defaults: ones(),
      ignored: CREATURE_UNUSED
    },
    {
      key: "PerLevelStatsMultiplier_DinoTamed",
      label: "Tamed, per level",
      desc: "Stat gained per point a player puts into a tamed creature.",
      defaults: [0.2, 1, 1, 1, 1, 1, 1, 1, 0.17, 1, 1, 1],
      ignored: CREATURE_UNUSED
    },
    {
      key: "PerLevelStatsMultiplier_DinoTamed_Add",
      label: "Tamed, taming bonus (add)",
      desc: "Flat bonus a creature gets when it is tamed.",
      defaults: [0.14, 1, 1, 1, 1, 1, 1, 1, 0.14, 1, 1, 1],
      ignored: CREATURE_UNUSED
    },
    {
      key: "PerLevelStatsMultiplier_DinoTamed_Affinity",
      label: "Tamed, taming bonus (effectiveness)",
      desc: "Bonus scaled by taming effectiveness.",
      defaults: [0.44, 1, 1, 1, 1, 1, 1, 1, 0.44, 1, 1, 1],
      ignored: CREATURE_UNUSED
    }
  ];
  var STRUCT_LISTS = [
    {
      key: "HarvestResourceItemAmountClassMultipliers",
      label: "Harvest amount per resource",
      desc: "Multiplies how much of one resource you get, on top of the global harvest amount.",
      fields: [
        { name: "ClassName", label: "Resource", suggest: "resources", required: true },
        { name: "Multiplier", label: "Multiplier", type: "float", default: 1 }
      ]
    },
    {
      key: "DinoClassDamageMultipliers",
      label: "Wild creature damage per species",
      desc: "Scales the damage one wild species deals.",
      fields: [
        { name: "ClassName", label: "Creature", suggest: "dinos", required: true },
        { name: "Multiplier", label: "Multiplier", type: "float", default: 1 }
      ]
    },
    {
      key: "DinoClassResistanceMultipliers",
      label: "Wild creature resistance per species",
      desc: "Scales how much damage one wild species shrugs off. Unlike the global resistance settings, higher means it takes less damage.",
      fields: [
        { name: "ClassName", label: "Creature", suggest: "dinos", required: true },
        { name: "Multiplier", label: "Multiplier", type: "float", default: 1 }
      ]
    },
    {
      key: "TamedDinoClassDamageMultipliers",
      label: "Tamed creature damage per species",
      desc: "Scales the damage one tamed species deals.",
      fields: [
        { name: "ClassName", label: "Creature", suggest: "dinos", required: true },
        { name: "Multiplier", label: "Multiplier", type: "float", default: 1 }
      ]
    },
    {
      key: "TamedDinoClassResistanceMultipliers",
      label: "Tamed creature resistance per species",
      desc: "Scales how much damage one tamed species shrugs off. Unlike the global resistance settings, higher means it takes less damage.",
      fields: [
        { name: "ClassName", label: "Creature", suggest: "dinos", required: true },
        { name: "Multiplier", label: "Multiplier", type: "float", default: 1 }
      ]
    },
    {
      key: "NPCReplacements",
      label: "Replace a creature",
      desc: 'Every spawn of the first creature becomes the second one. Leave "Replace with" empty to stop it spawning.',
      fields: [
        { name: "FromClassName", label: "Creature", suggest: "dinos", required: true },
        { name: "ToClassName", label: "Replace with", suggest: "dinos" }
      ]
    },
    {
      key: "EngramEntryAutoUnlocks",
      label: "Auto-unlock engrams",
      desc: "Unlocks an engram for free once a survivor reaches the level.",
      fields: [
        { name: "EngramClassName", label: "Engram class", required: true },
        { name: "LevelToAutoUnlock", label: "At level", type: "int", default: 0 }
      ]
    }
  ];

  // js/ui/dom.js
  function h(tag, props = {}, ...children) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "dataset") Object.assign(el.dataset, v);
      else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
      else if (k === "value") el.value = v;
      else if (k === "checked" || k === "selected" || k === "disabled") el[k] = !!v;
      else if (v === true) el.setAttribute(k, "");
      else el.setAttribute(k, String(v));
    }
    for (const c of children.flat(Infinity)) {
      if (c == null || c === false) continue;
      el.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return el;
  }
  var ICONS = {
    copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    reset: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    dice: '<rect width="16" height="16" x="4" y="4" rx="3"/><circle cx="9" cy="9" r=".6" fill="currentColor"/><circle cx="15" cy="15" r=".6" fill="currentColor"/><circle cx="15" cy="9" r=".6" fill="currentColor"/><circle cx="9" cy="15" r=".6" fill="currentColor"/>',
    plus: '<path d="M5 12h14M12 5v14"/>',
    trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>'
  };
  function icon(name) {
    const tpl = document.createElement("template");
    tpl.innerHTML = `<svg class="icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
    return tpl.content.firstElementChild;
  }
  function toast(text, { level = "ok" } = {}) {
    const box = document.getElementById("toasts");
    const el = h("div", { class: `toast toast-${level}`, role: "status" }, icon(level === "ok" ? "check" : "alert"), h("span", {}, text));
    box.append(el);
    setTimeout(() => el.classList.add("leaving"), 2600);
    setTimeout(() => el.remove(), 3e3);
  }
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = h("textarea", { class: "offscreen" });
      ta.value = text;
      document.body.append(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    }
  }
  function downloadText(name, text, type = "text/plain") {
    const url = URL.createObjectURL(new Blob([text], { type: `${type};charset=utf-8` }));
    const a = h("a", { href: url, download: name, class: "offscreen" });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }
  function readFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsText(file);
    });
  }

  // js/values.js
  function getValue(state2, setting) {
    return Object.hasOwn(state2.values, setting.key) ? state2.values[setting.key] : setting.default;
  }
  function same(a, b) {
    if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) < 1e-9;
    return (a ?? "") === (b ?? "");
  }
  function setValue(state2, setting, value) {
    if (same(value, setting.default)) delete state2.values[setting.key];
    else state2.values[setting.key] = value;
  }
  function isChanged(state2, setting) {
    return Object.hasOwn(state2.values, setting.key);
  }
  function formatNumber(n, float = false) {
    if (typeof n !== "number" || !Number.isFinite(n)) n = Number(n) || 0;
    let s = String(Number(n.toFixed(6)));
    if (float && /^-?\d+$/.test(s)) s += ".0";
    return s;
  }
  function formatValue(setting, value) {
    switch (setting.type) {
      case "bool":
        return value ? "True" : "False";
      case "float":
        return formatNumber(value, true);
      case "int":
        return formatNumber(Math.trunc(Number(value) || 0));
      case "text":
        return String(value ?? "").replace(/\r?\n/g, "\\n");
      default:
        return String(value ?? "");
    }
  }
  function displayValue(setting, value) {
    if (setting.type === "bool") return value ? "On" : "Off";
    if (setting.type === "enum") {
      const opt = setting.options?.find((o) => String(o.value) === String(value));
      if (opt) return opt.label;
    }
    if (value === "" || value == null) return "empty";
    if (typeof value === "number") return formatNumber(value);
    return String(value);
  }

  // js/ui/controls.js
  var uid = 0;
  function randomPassword(length = 16) {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
    const bytes = crypto.getRandomValues(new Uint32Array(length));
    return Array.from(bytes, (b) => chars[b % chars.length]).join("");
  }
  function control(setting, value, onChange) {
    const id = `f-${setting.key}-${++uid}`;
    switch (setting.type) {
      case "bool": {
        const input = h("input", {
          type: "checkbox",
          role: "switch",
          id,
          checked: !!value,
          onchange: (e) => onChange(e.target.checked)
        });
        return { id, el: h("label", { class: "switch" }, input, h("span", { class: "switch-track", "aria-hidden": "true" })) };
      }
      case "enum": {
        const options = [...setting.options || []];
        if (!options.some((o) => String(o.value) === String(value))) options.push({ value, label: String(value) });
        const numeric = typeof setting.default === "number";
        const select = h(
          "select",
          { id, class: "input", onchange: (e) => onChange(numeric ? Number(e.target.value) : e.target.value) },
          options.map((o) => h("option", { value: String(o.value), selected: String(o.value) === String(value) }, o.label))
        );
        return { id, el: select };
      }
      case "int":
      case "float": {
        const input = h("input", {
          id,
          class: "input input-num",
          type: "number",
          inputmode: setting.type === "int" ? "numeric" : "decimal",
          step: setting.step ?? (setting.type === "int" ? 1 : "any"),
          min: setting.min,
          max: setting.max,
          value: String(value),
          oninput: (e) => {
            const t = e.target.value.trim();
            if (t === "") return onChange(setting.default);
            const n = Number(t);
            if (Number.isFinite(n)) onChange(setting.type === "int" ? Math.trunc(n) : n);
          }
        });
        return { id, el: input };
      }
      case "password": {
        const input = h("input", {
          id,
          class: "input",
          type: "password",
          autocomplete: "new-password",
          spellcheck: "false",
          value: value ?? "",
          oninput: (e) => onChange(e.target.value)
        });
        const show = h("button", {
          type: "button",
          class: "icon-btn",
          title: "Show or hide",
          "aria-label": "Show or hide password",
          onclick: () => {
            input.type = input.type === "password" ? "text" : "password";
          }
        }, icon("eye"));
        const generate = h("button", {
          type: "button",
          class: "icon-btn",
          title: "Generate a strong password",
          "aria-label": "Generate a strong password",
          onclick: () => {
            input.value = randomPassword();
            input.type = "text";
            onChange(input.value);
          }
        }, icon("dice"));
        return { id, el: h("div", { class: "input-group" }, input, show, generate) };
      }
      case "text": {
        const ta = h("textarea", { id, class: "input", rows: 3, oninput: (e) => onChange(e.target.value) });
        ta.value = value ?? "";
        return { id, el: ta };
      }
      default: {
        const input = h("input", {
          id,
          class: "input",
          type: "text",
          spellcheck: "false",
          value: value ?? "",
          placeholder: setting.placeholder,
          oninput: (e) => onChange(e.target.value)
        });
        return { id, el: input };
      }
    }
  }

  // js/data/classes.js
  var RESOURCE_CLASSES = [
    ["PrimalItemResource_Stone_C", "Stone"],
    ["PrimalItemResource_Flint_C", "Flint"],
    ["PrimalItemResource_Wood_C", "Wood"],
    ["PrimalItemResource_Thatch_C", "Thatch"],
    ["PrimalItemResource_Fibers_C", "Fiber"],
    ["PrimalItemResource_Metal_C", "Metal"],
    ["PrimalItemResource_Hide_C", "Hide"],
    ["PrimalItemResource_Chitin_C", "Chitin"],
    ["PrimalItemResource_Keratin_C", "Keratin"],
    ["PrimalItemResource_Oil_C", "Oil"],
    ["PrimalItemResource_Crystal_C", "Crystal"],
    ["PrimalItemResource_Obsidian_C", "Obsidian"],
    ["PrimalItemResource_Silicon_C", "Silica pearls"],
    ["PrimalItemResource_BlackPearl_C", "Black pearl"],
    ["PrimalItemResource_Sulfur_C", "Sulfur"],
    ["PrimalItemResource_Polymer_Organic_C", "Organic polymer"],
    ["PrimalItemResource_Sap_C", "Sap"],
    ["PrimalItemResource_Pelt_C", "Pelt"],
    ["PrimalItemResource_Wool_C", "Wool"],
    ["PrimalItemResource_Clay_C", "Clay"],
    ["PrimalItemResource_Sand_C", "Sand"],
    ["PrimalItemResource_Silk_C", "Silk"],
    ["PrimalItemResource_Salt_C", "Salt"],
    ["PrimalItemResource_AnglerGel_C", "Angler gel"],
    ["PrimalItemResource_ElementShard_C", "Element shard"]
  ];
  var DINO_CLASSES = [
    ["Rex_Character_BP_C", "Rex"],
    ["Raptor_Character_BP_C", "Raptor"],
    ["Gigant_Character_BP_C", "Giganotosaurus"],
    ["Spino_Character_BP_C", "Spino"],
    ["Allo_Character_BP_C", "Allosaurus"],
    ["Carno_Character_BP_C", "Carnotaurus"],
    ["Therizino_Character_BP_C", "Therizinosaurus"],
    ["Yutyrannus_Character_BP_C", "Yutyrannus"],
    ["Stego_Character_BP_C", "Stegosaurus"],
    ["Trike_Character_BP_C", "Triceratops"],
    ["Ankylo_Character_BP_C", "Ankylosaurus"],
    ["Doed_Character_BP_C", "Doedicurus"],
    ["Mammoth_Character_BP_C", "Mammoth"],
    ["Sauropod_Character_BP_C", "Brontosaurus"],
    ["Para_Character_BP_C", "Parasaur"],
    ["Pachy_Character_BP_C", "Pachy"],
    ["Dodo_Character_BP_C", "Dodo"],
    ["Direwolf_Character_BP_C", "Direwolf"],
    ["Saber_Character_BP_C", "Sabertooth"],
    ["Argent_Character_BP_C", "Argentavis"],
    ["Ptero_Character_BP_C", "Pteranodon"],
    ["Quetz_Character_BP_C", "Quetzal"],
    ["Megalodon_Character_BP_C", "Megalodon"],
    ["Mosa_Character_BP_C", "Mosasaurus"],
    ["Plesiosaur_Character_BP_C", "Plesiosaur"],
    ["Basilosaurus_Character_BP_C", "Basilosaurus"],
    ["Tusoteuthis_Character_BP_C", "Tusoteuthis"]
  ];

  // js/ini.js
  var COMMENT = /^\s*[;#]/;
  var SECTION = /^\s*\[(.+?)\]\s*$/;
  function depth(s) {
    let d = 0;
    let quoted = false;
    for (const c of s) {
      if (c === '"') quoted = !quoted;
      else if (!quoted && c === "(") d++;
      else if (!quoted && c === ")") d--;
    }
    return d;
  }
  function parseIni(text) {
    const lines = text.replace(/^﻿/, "").split(/\r?\n/);
    const entries = [];
    let section = null;
    for (let i = 0; i < lines.length; i++) {
      const raw = lines[i];
      if (!raw.trim() || COMMENT.test(raw)) continue;
      const header = raw.match(SECTION);
      if (header) {
        section = header[1].trim();
        continue;
      }
      const eq = raw.indexOf("=");
      if (eq === -1) {
        entries.push({ section, key: null, value: raw.trim(), line: i + 1 });
        continue;
      }
      const start = i;
      const key = raw.slice(0, eq).trim();
      let value = raw.slice(eq + 1).trim();
      while (depth(value) > 0 && i + 1 < lines.length && !SECTION.test(lines[i + 1])) {
        i++;
        value += lines[i].trim();
      }
      entries.push({ section, key, value, line: start + 1, joined: i > start });
    }
    return entries;
  }
  function splitTop(s, sep) {
    const parts = [];
    let d = 0;
    let quoted = false;
    let cur = "";
    for (const c of s) {
      if (c === '"') quoted = !quoted;
      else if (!quoted && c === "(") d++;
      else if (!quoted && c === ")") d--;
      if (c === sep && d === 0 && !quoted) {
        parts.push(cur);
        cur = "";
      } else {
        cur += c;
      }
    }
    if (cur.trim()) parts.push(cur);
    return parts;
  }
  var unquote = (v) => v.length >= 2 && v.startsWith('"') && v.endsWith('"') ? v.slice(1, -1) : v;
  function parseStruct(value) {
    const s = value.trim();
    if (!s.startsWith("(") || !s.endsWith(")")) return null;
    const out = {};
    for (const part of splitTop(s.slice(1, -1), ",")) {
      const eq = part.indexOf("=");
      if (eq === -1) continue;
      out[part.slice(0, eq).trim()] = unquote(part.slice(eq + 1).trim());
    }
    return out;
  }
  var Sections = class {
    constructor(order = []) {
      this.map = new Map(order.map((name) => [name, []]));
    }
    resolve(name) {
      const lower = name.toLowerCase();
      for (const k of this.map.keys()) if (k.toLowerCase() === lower) return k;
      this.map.set(name, []);
      return name;
    }
    add(section, line) {
      this.map.get(this.resolve(section)).push(line);
    }
    /** Appends free-form INI text; lines before any header go to `fallback`. */
    merge(text, fallback) {
      let current = fallback;
      for (const line of String(text || "").split(/\r?\n/)) {
        const t = line.trim();
        if (!t) continue;
        const header = t.match(SECTION);
        if (header) {
          current = this.resolve(header[1].trim());
          continue;
        }
        this.add(current, t);
      }
    }
    get lineCount() {
      let n = 0;
      for (const lines of this.map.values()) n += lines.length;
      return n;
    }
    toString() {
      const blocks = [...this.map].filter(([, lines]) => lines.length).map(([name, lines]) => `[${name}]
${lines.join("\n")}`);
      return blocks.length ? blocks.join("\n\n") + "\n" : "";
    }
  };
  function tokenize(text) {
    const tokens = [];
    let cur = "";
    let quoted = false;
    let any = false;
    for (const c of text) {
      if (c === '"') {
        quoted = !quoted;
        any = true;
      } else if (!quoted && /\s/.test(c)) {
        if (any) tokens.push(cur);
        cur = "";
        any = false;
      } else {
        cur += c;
        any = true;
      }
    }
    if (any) tokens.push(cur);
    return tokens;
  }

  // js/generate.js
  var GAME_SECTION = "/script/shootergame.shootergamemode";
  var GUS_ORDER = ["ServerSettings", "SessionSettings", "MessageOfTheDay", "/Script/Engine.GameSession"];
  function included(state2, setting) {
    if (state2.options.omitManaged && isManaged(setting)) return false;
    return isChanged(state2, setting) || state2.options.includeDefaults;
  }
  function buildGus(state2) {
    const doc = new Sections(GUS_ORDER);
    for (const s of SETTINGS2) {
      if (s.file === "gus" && included(state2, s)) doc.add(s.section, `${s.key}=${formatValue(s, getValue(state2, s))}`);
    }
    doc.merge(state2.custom.gus, "ServerSettings");
    return { text: doc.toString(), count: doc.lineCount };
  }
  function formatStruct(def, row) {
    const parts = def.fields.map((f) => {
      const v = row[f.name];
      if (f.type === "float" || f.type === "int") return `${f.name}=${formatNumber(v ?? f.default, f.type === "float")}`;
      return `${f.name}="${String(v ?? "").replace(/"/g, "").trim()}"`;
    });
    return `(${parts.join(",")})`;
  }
  var validRows = (def, rows) => (rows || []).filter((row) => def.fields.every((f) => !f.required || String(row[f.name] ?? "").trim()));
  function buildGame(state2) {
    const doc = new Sections([GAME_SECTION]);
    for (const s of SETTINGS2) {
      if (s.file === "game" && included(state2, s)) doc.add(GAME_SECTION, `${s.key}=${formatValue(s, getValue(state2, s))}`);
    }
    for (const table of STAT_TABLES) {
      const overrides = state2.stats[table.key] || {};
      for (let i = 0; i < 12; i++) {
        if (Object.hasOwn(overrides, i)) doc.add(GAME_SECTION, `${table.key}[${i}]=${formatNumber(overrides[i], true)}`);
      }
    }
    for (const def of STRUCT_LISTS) {
      for (const row of validRows(def, state2.lists[def.key])) doc.add(GAME_SECTION, `${def.key}=${formatStruct(def, row)}`);
    }
    doc.merge(state2.custom.game, GAME_SECTION);
    return { text: doc.toString(), count: doc.lineCount };
  }
  var quote = (v) => /\s/.test(v) ? `"${v}"` : v;
  function buildCommand(state2) {
    const omit = state2.options.omitManaged;
    const map = String(state2.launch.map || "TheIsland_WP").trim();
    const options = [];
    const flags = [];
    if (!omit && state2.launch.port) flags.push(`-port=${state2.launch.port}`);
    for (const s of SETTINGS2) {
      if (s.file !== "cmd" || !included(state2, s)) continue;
      const v = getValue(state2, s);
      if (s.cmd === "option") {
        options.push(`${s.key}=${formatValue(s, v)}`);
      } else if (s.cmd === "flag" || s.type === "bool") {
        if (v) flags.push(`-${s.key}`);
      } else if (String(v ?? "") !== "") {
        flags.push(`-${s.key}=${quote(formatValue(s, v))}`);
      }
    }
    for (const token of tokenize(state2.custom.cmd || "")) {
      if (token.startsWith("?")) options.push(token.slice(1));
      else flags.push(quote(token));
    }
    const url = [map, "listen", ...options].join("?");
    return {
      full: ["ArkAscendedServer.exe", quote(url), ...flags].join(" "),
      url,
      map,
      options,
      flags,
      count: options.length + flags.length
    };
  }

  // js/ui/views.js
  var DEFAULT_LAUNCH = blankState().launch;
  var launchChanges = (st) => (st.launch.map !== DEFAULT_LAUNCH.map ? 1 : 0) + (st.launch.port !== DEFAULT_LAUNCH.port ? 1 : 0);
  function pageChanges(st, pageId) {
    if (pageId === "stats") return Object.values(st.stats).reduce((n2, t) => n2 + Object.keys(t).length, 0);
    if (pageId === "lists") return STRUCT_LISTS.reduce((n2, def) => n2 + validRows(def, st.lists[def.key]).length, 0);
    if (pageId === "custom") {
      return ["gus", "game", "cmd"].reduce((n2, k) => n2 + (st.custom[k] || "").split(/\r?\n/).filter((l) => l.trim() && !l.trim().startsWith("[")).length, 0);
    }
    const n = settingsIn(pageId).filter((s) => isChanged(st, s)).length;
    return pageId === "launch" ? n + launchChanges(st) : n;
  }
  function renderSidebar(nav2, activeId) {
    const st = store.state;
    const link = (page) => {
      const n = pageChanges(st, page.id);
      return h("a", {
        class: "nav-link",
        href: `#/${page.id}`,
        "aria-current": page.id === activeId ? "page" : null
      }, h("span", {}, page.label), n ? h("span", { class: "nav-count", title: `${n} changed` }, n) : null);
    };
    const total = PAGES.reduce((n, p) => n + pageChanges(st, p.id), 0);
    nav2.replaceChildren(
      h("div", { class: "nav-group" }, h("div", { class: "nav-label" }, "Settings"), CATEGORIES.map(link)),
      h("div", { class: "nav-group" }, h("div", { class: "nav-label" }, "Advanced"), TOOL_PAGES.map(link)),
      h(
        "div",
        { class: "nav-foot" },
        h("div", {}, total ? `${total} change${total === 1 ? "" : "s"} from default` : "Everything is at default"),
        h("div", { class: "nav-foot-muted" }, "Saved in this browser only.")
      )
    );
  }
  function keyLabel(s) {
    if (s.file !== "cmd") return s.key;
    if (s.cmd === "option") return `?${s.key}=`;
    if (s.cmd === "flag" || s.type === "bool") return `-${s.key}`;
    return `-${s.key}=`;
  }
  function settingRow(s) {
    const changed = isChanged(store.state, s);
    const ctrl = control(s, getValue(store.state, s), (v) => {
      store.update((st) => setValue(st, s, v));
      row.classList.toggle("changed", isChanged(store.state, s));
    });
    const reset = h("button", {
      type: "button",
      class: "icon-btn reset",
      title: "Reset to default",
      "aria-label": `Reset ${s.label} to default`,
      onclick: () => {
        store.update((st) => setValue(st, s, s.default));
        row.replaceWith(settingRow(s));
      }
    }, icon("reset"));
    const row = h(
      "div",
      { class: `setting${changed ? " changed" : ""}`, id: `s-${s.key}` },
      h(
        "div",
        { class: "setting-info" },
        h(
          "div",
          { class: "setting-title" },
          h("label", { for: ctrl.id }, s.label),
          h("span", { class: `badge badge-${s.file}`, title: `Written to ${FILES[s.file].name}` }, FILES[s.file].short)
        ),
        h("code", { class: "setting-key" }, keyLabel(s)),
        s.desc ? h("p", { class: "setting-desc" }, s.desc) : null
      ),
      h(
        "div",
        { class: "setting-control" },
        h("div", { class: "control-line" }, ctrl.el, reset),
        h("div", { class: "setting-default" }, `Default: ${displayValue(s, s.default)}`)
      )
    );
    return row;
  }
  function pageHead(page, { onReset, extra } = {}) {
    const n = pageChanges(store.state, page.id);
    return h(
      "header",
      { class: "page-head" },
      h(
        "div",
        { class: "page-title" },
        h("h1", {}, page.label),
        page.desc ? h("p", {}, page.desc) : null
      ),
      h(
        "div",
        { class: "page-actions" },
        extra || null,
        onReset && n ? h("button", {
          type: "button",
          class: "btn btn-ghost",
          onclick: () => {
            if (confirm(`Reset ${n} change${n === 1 ? "" : "s"} on this page to default?`)) onReset();
          }
        }, icon("reset"), "Reset page") : null
      )
    );
  }
  function rowsCard(settings) {
    return h("div", { class: "card setting-list" }, settings.map(settingRow));
  }
  function categoryPage(page) {
    const changedOnly = uiPref("changedOnly", false);
    const all = settingsIn(page.id);
    const visible = changedOnly ? all.filter((s) => isChanged(store.state, s)) : all;
    const basic = visible.filter((s) => !s.advanced);
    const advanced = visible.filter((s) => s.advanced);
    const filter = h(
      "label",
      { class: "chip-toggle" },
      h("input", {
        type: "checkbox",
        checked: changedOnly,
        onchange: (e) => {
          setUiPref("changedOnly", e.target.checked);
          store.update(() => {
          }, { structural: true });
        }
      }),
      h("span", {}, "Changed only")
    );
    const nodes = [
      pageHead(page, {
        extra: filter,
        onReset: () => store.update((st) => {
          for (const s of all) delete st.values[s.key];
          if (page.id === "launch") st.launch = { ...DEFAULT_LAUNCH };
        }, { structural: true })
      })
    ];
    if (page.id === "launch") nodes.push(launchCard());
    if (!all.length) {
      nodes.push(h("div", { class: "empty" }, "No settings in this category yet."));
    } else if (!visible.length) {
      nodes.push(h("div", { class: "empty" }, "Nothing changed on this page."));
    } else {
      if (basic.length) nodes.push(rowsCard(basic));
      if (advanced.length) {
        const open = changedOnly || advanced.some((s) => isChanged(store.state, s));
        nodes.push(h(
          "details",
          { class: "advanced", open },
          h("summary", {}, `Advanced (${advanced.length})`),
          rowsCard(advanced)
        ));
      }
    }
    return nodes;
  }
  function launchCard() {
    const st = store.state;
    const known = MAPS.some((m) => m.id === st.launch.map);
    const customInput = h("input", {
      class: "input",
      type: "text",
      spellcheck: "false",
      placeholder: "e.g. Astraeos_WP",
      value: known ? "" : st.launch.map,
      hidden: known,
      "aria-label": "Custom map ID",
      oninput: (e) => store.update((s) => {
        s.launch.map = e.target.value.trim();
      })
    });
    const select = h(
      "select",
      {
        class: "input",
        id: "launch-map",
        onchange: (e) => {
          const v = e.target.value;
          customInput.hidden = v !== "__custom";
          if (v === "__custom") {
            customInput.focus();
            store.update((s) => {
              s.launch.map = customInput.value.trim();
            });
          } else {
            store.update((s) => {
              s.launch.map = v;
            });
          }
        }
      },
      MAPS.map((m) => h("option", { value: m.id, selected: m.id === st.launch.map }, m.label)),
      h("option", { value: "__custom", selected: !known }, "Other map (type its ID)\u2026")
    );
    const port = h("input", {
      class: "input input-num",
      id: "launch-port",
      type: "number",
      min: 1,
      max: 65535,
      value: String(st.launch.port),
      oninput: (e) => {
        const n = Number(e.target.value);
        if (Number.isInteger(n) && n > 0 && n < 65536) store.update((s) => {
          s.launch.port = n;
        });
      }
    });
    return h(
      "div",
      { class: "card setting-list" },
      h(
        "div",
        { class: "setting" },
        h(
          "div",
          { class: "setting-info" },
          h("div", { class: "setting-title" }, h("label", { for: "launch-map" }, "Map"), h("span", { class: "badge badge-cmd" }, "Launch")),
          h("code", { class: "setting-key" }, `${st.launch.map || "Map"}?listen`),
          h("p", { class: "setting-desc" }, "The map the server loads. Mod maps need their mod ID in the mods option too.")
        ),
        h("div", { class: "setting-control" }, select, customInput)
      ),
      h(
        "div",
        { class: "setting" },
        h(
          "div",
          { class: "setting-info" },
          h("div", { class: "setting-title" }, h("label", { for: "launch-port" }, "Game port"), h("span", { class: "badge badge-cmd" }, "Launch")),
          h("code", { class: "setting-key" }, "-port="),
          h("p", { class: "setting-desc" }, "UDP port players connect to. Forward it on your router. Each server on the same machine needs its own.")
        ),
        h(
          "div",
          { class: "setting-control" },
          h("div", { class: "control-line" }, port),
          h("div", { class: "setting-default" }, `Default: ${DEFAULT_LAUNCH.port}`)
        )
      )
    );
  }
  function statsPage(page) {
    const st = store.state;
    const head = h(
      "tr",
      {},
      h("th", { scope: "col" }, "Stat"),
      STAT_TABLES.map((t) => h("th", { scope: "col", title: t.desc }, t.label, h("code", {}, t.key.replace("PerLevelStatsMultiplier_", "PerLevel\u2026_"))))
    );
    const cell = (table, i) => {
      if (table.ignored.includes(i)) return h("td", { class: "stat-na", title: "The game ignores this stat here" }, "\u2014");
      const overrides = st.stats[table.key] || {};
      const has = Object.hasOwn(overrides, i);
      const td = h("td", { class: has ? "changed" : "" });
      const input = h("input", {
        class: "input input-num input-cell",
        type: "number",
        step: "any",
        min: 0,
        placeholder: String(table.defaults[i]),
        value: has ? String(overrides[i]) : "",
        "aria-label": `${table.label}: ${STATS[i]}`,
        oninput: (e) => {
          const t = e.target.value.trim();
          const n = Number(t);
          store.update((s) => {
            var _a, _b;
            const o = (_a = s.stats)[_b = table.key] ?? (_a[_b] = {});
            if (t === "" || !Number.isFinite(n) || same(n, table.defaults[i])) delete o[i];
            else o[i] = n;
            if (!Object.keys(o).length) delete s.stats[table.key];
          });
          td.classList.toggle("changed", Object.hasOwn(store.state.stats[table.key] || {}, i));
        }
      });
      td.append(input);
      return td;
    };
    const body2 = STATS.map((name, i) => h("tr", {}, h("th", { scope: "row" }, h("span", { class: "stat-index" }, i), name), STAT_TABLES.map((t) => cell(t, i))));
    return [
      pageHead(page, { onReset: () => store.update((s) => {
        s.stats = {};
      }, { structural: true }) }),
      h("p", { class: "page-note" }, "Empty cells use the default shown in grey. Type a value to override it. A value of 0 counts as 1, so use 0.01 to nearly switch a stat off."),
      h("div", { class: "card table-wrap" }, h("table", { class: "stat-table" }, h("thead", {}, head), h("tbody", {}, body2))),
      h("div", { class: "legend" }, STAT_TABLES.map((t) => h("div", {}, h("strong", {}, t.label), ` \u2014 ${t.desc}`)))
    ];
  }
  function datalists() {
    return [
      h("datalist", { id: "dl-resources" }, RESOURCE_CLASSES.map(([v, label]) => h("option", { value: v }, label))),
      h("datalist", { id: "dl-dinos" }, DINO_CLASSES.map(([v, label]) => h("option", { value: v }, label)))
    ];
  }
  function listCard(def) {
    const rowsBox = h("div", { class: "list-rows" });
    const rows = () => store.state.lists[def.key] || [];
    const paint = () => {
      const items = rows();
      rowsBox.replaceChildren(
        ...items.length ? items.map((row, i) => listRow(def, row, i, paint)) : [h("div", { class: "list-empty" }, "No entries.")]
      );
    };
    const add = h("button", {
      type: "button",
      class: "btn btn-ghost",
      onclick: () => {
        store.update((s) => {
          var _a, _b;
          ((_a = s.lists)[_b = def.key] ?? (_a[_b] = [])).push({});
        });
        paint();
        rowsBox.querySelector(".list-row:last-child input")?.focus();
      }
    }, icon("plus"), "Add");
    paint();
    return h(
      "section",
      { class: "card list-card" },
      h(
        "div",
        { class: "list-head" },
        h(
          "div",
          {},
          h("h2", {}, def.label),
          h("p", {}, def.desc),
          h("code", { class: "setting-key" }, def.key)
        ),
        add
      ),
      h("div", { class: "list-cols" }, def.fields.map((f) => h("span", {}, f.label)), h("span", {})),
      rowsBox
    );
  }
  function listRow(def, row, index, repaint) {
    const set = (field, value) => store.update((s) => {
      const r = s.lists[def.key][index];
      if (value === "" || value == null) delete r[field];
      else r[field] = value;
    });
    return h(
      "div",
      { class: "list-row" },
      def.fields.map((f) => {
        const numeric = f.type === "float" || f.type === "int";
        return h("input", {
          class: `input${numeric ? " input-num" : ""}`,
          type: numeric ? "number" : "text",
          step: numeric ? "any" : null,
          spellcheck: "false",
          list: f.suggest ? `dl-${f.suggest}` : null,
          placeholder: numeric ? String(f.default) : f.suggest === "dinos" ? "e.g. Rex_Character_BP_C" : f.suggest === "resources" ? "e.g. PrimalItemResource_Stone_C" : "",
          value: row[f.name] ?? "",
          "aria-label": f.label,
          oninput: (e) => {
            const t = e.target.value.trim();
            if (!numeric) return set(f.name, t);
            const n = Number(t);
            set(f.name, t === "" || !Number.isFinite(n) ? null : n);
          }
        });
      }),
      h("button", {
        type: "button",
        class: "icon-btn",
        title: "Remove",
        "aria-label": "Remove entry",
        onclick: () => {
          store.update((s) => {
            s.lists[def.key].splice(index, 1);
            if (!s.lists[def.key].length) delete s.lists[def.key];
          });
          repaint();
        }
      }, icon("trash"))
    );
  }
  function listsPage(page) {
    return [
      pageHead(page, { onReset: () => store.update((s) => {
        s.lists = {};
      }, { structural: true }) }),
      h("p", { class: "page-note" }, "Class names are the blueprint class IDs (see the ARK wiki\u2019s creature and item ID pages). Suggestions appear as you type, and mod classes work too."),
      datalists(),
      STRUCT_LISTS.map(listCard)
    ];
  }
  function customPage(page) {
    const area = (key, label, help, placeholder) => {
      const ta = h("textarea", {
        class: "input code-input",
        rows: 8,
        spellcheck: "false",
        placeholder,
        oninput: (e) => store.update((s) => {
          s.custom[key] = e.target.value;
        })
      });
      ta.value = store.state.custom[key] || "";
      return h(
        "section",
        { class: "card custom-card" },
        h("h2", {}, label),
        h("p", {}, help),
        ta
      );
    };
    return [
      pageHead(page, { onReset: () => store.update((s) => {
        s.custom = { gus: "", game: "", cmd: "" };
      }, { structural: true }) }),
      area("gus", "GameUserSettings.ini", "Lines without a [Section] header go under [ServerSettings].", "SomeSetting=True\n\n[SomeOtherSection]\nKey=Value"),
      area("game", "Game.ini", "Lines without a header go under [/script/shootergame.shootergamemode]. Good for ConfigOverride\u2026 entries, supply crate loot and spawn changes.", 'ConfigOverrideItemCraftingCosts=(ItemClassString="PrimalItemResource_MetalIngot_C",BaseCraftingResourceRequirements=((ResourceItemTypeString="PrimalItemResource_Metal_C",BaseResourceRequirement=1.0,bCraftingRequireExactResourceType=false)))'),
      area("cmd", "Command line", "Extra launch arguments. Start ?Key=Value options with ? and flags with -.", "?SomeOption=True -SomeFlag")
    ];
  }
  function searchPage(query) {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = SETTINGS2.filter((s) => {
      const hay = `${s.key} ${s.label} ${s.desc || ""}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
    const nodes = [h("header", { class: "page-head" }, h(
      "div",
      { class: "page-title" },
      h("h1", {}, `${hits.length} result${hits.length === 1 ? "" : "s"}`),
      h("p", {}, `for \u201C${query}\u201D`)
    ))];
    if (!hits.length) {
      nodes.push(h("div", { class: "empty" }, "No setting matches. Per-level stats and class overrides are under Advanced."));
      return nodes;
    }
    for (const cat of CATEGORIES) {
      const group = hits.filter((s) => s.category === cat.id);
      if (!group.length) continue;
      nodes.push(h("h2", { class: "group-title" }, cat.label), rowsCard(group));
    }
    return nodes;
  }
  function renderView(main2, { page: pageId, search: search2 }) {
    let nodes;
    if (search2) {
      nodes = searchPage(search2);
    } else {
      const page = PAGES.find((p) => p.id === pageId) || PAGES[0];
      if (page.id === "stats") nodes = statsPage(page);
      else if (page.id === "lists") nodes = listsPage(page);
      else if (page.id === "custom") nodes = customPage(page);
      else nodes = categoryPage(page);
    }
    main2.replaceChildren(h("div", { class: "page" }, nodes));
  }

  // js/checks.js
  function runChecks(state2) {
    const out = [];
    const warn = (text) => out.push({ level: "warn", text });
    const info = (text) => out.push({ level: "info", text });
    const val = (key) => {
      const s = findSetting(key);
      return s ? getValue(state2, s) : void 0;
    };
    const changed = (key) => {
      const s = findSetting(key);
      return !!s && isChanged(state2, s);
    };
    const managedOmitted = state2.options.omitManaged;
    if (!managedOmitted && val("RCONEnabled") === true) {
      const pw = String(val("ServerAdminPassword") || "");
      if (pw.length < 10) {
        warn("RCON is on and the admin password is short or empty. Anyone who can reach the RCON port and guess it gets full admin. Use 10+ characters, or keep the RCON port closed on your router.");
      }
    } else if (!managedOmitted && findSetting("ServerAdminPassword") && !val("ServerAdminPassword")) {
      info("No admin password set, so nobody can use admin commands in game.");
    }
    if (changed("KickIdlePlayersPeriod") && findSetting("EnableIdlePlayerKick") && !val("EnableIdlePlayerKick")) {
      warn("KickIdlePlayersPeriod does nothing unless the EnableIdlePlayerKick launch option is on.");
    }
    if (val("PreventTribeAlliances") === true && changed("MaxAlliancesPerTribe")) {
      info("Alliances are turned off (PreventTribeAlliances), so MaxAlliancesPerTribe has no effect.");
    }
    const save = val("AutoSavePeriodMinutes");
    if (changed("AutoSavePeriodMinutes") && typeof save === "number" && save > 0 && save < 5) {
      info(`Saving every ${save} minute${save === 1 ? "" : "s"} can cause lag spikes once the save file grows. 10\u201315 minutes is typical.`);
    }
    if (changed("MaxPlayers") && changed("WinLiveMaxPlayers") && val("MaxPlayers") !== val("WinLiveMaxPlayers")) {
      warn(`Player slots are set twice with different values (MaxPlayers ${val("MaxPlayers")}, WinLiveMaxPlayers ${val("WinLiveMaxPlayers")}). Keep one.`);
    }
    const builderKeys = new Set(SETTINGS2.filter((s) => isChanged(state2, s)).map((s) => s.key.toLowerCase()));
    const dupes = /* @__PURE__ */ new Set();
    for (const text of [state2.custom.gus, state2.custom.game]) {
      for (const e of parseIni(text || "")) {
        if (e.key && builderKeys.has(e.key.toLowerCase())) dupes.add(e.key);
      }
    }
    for (const token of tokenize(state2.custom.cmd || "")) {
      const key = token.replace(/^[?-]/, "").split("=")[0];
      if (builderKeys.has(key.toLowerCase())) dupes.add(key);
    }
    for (const key of dupes) warn(`${key} is set both in Custom lines and in the builder, so it will appear twice.`);
    return out;
  }

  // js/ui/output.js
  var TABS = [
    { id: "gus", label: "GameUserSettings.ini", file: "GameUserSettings.ini" },
    { id: "game", label: "Game.ini", file: "Game.ini" },
    { id: "cmd", label: "Command line", file: "launch-command.txt" }
  ];
  var CONFIG_PATH = "ShooterGame\\Saved\\Config\\WindowsServer\\";
  function iniCode(text) {
    const code = h("code");
    for (const line of text.replace(/\n$/, "").split("\n")) {
      if (/^\[.*\]$/.test(line)) {
        code.append(h("span", { class: "tok-section" }, line));
      } else {
        const eq = line.indexOf("=");
        if (eq === -1) code.append(line);
        else code.append(h("span", { class: "tok-key" }, line.slice(0, eq)), h("span", { class: "tok-punct" }, "="), h("span", { class: "tok-value" }, line.slice(eq + 1)));
      }
      code.append("\n");
    }
    return h("pre", { class: "code" }, code);
  }
  function cmdCode(parts) {
    const code = h("code");
    parts.forEach((p, i) => {
      if (i) code.append(" ");
      code.append(h("span", { class: p.startsWith("-") ? "tok-key" : p.includes("?") ? "tok-value" : "tok-section" }, p));
    });
    return h("pre", { class: "code code-wrap" }, code);
  }
  function actions(text, fileName, crlf = true) {
    return h(
      "div",
      { class: "code-actions" },
      h("button", {
        type: "button",
        class: "btn btn-sm",
        onclick: async () => {
          const ok = await copyText(text);
          toast(ok ? "Copied to clipboard" : "Copy failed. Select the text and copy it by hand.", { level: ok ? "ok" : "warn" });
        }
      }, icon("copy"), "Copy"),
      fileName ? h("button", {
        type: "button",
        class: "btn btn-sm",
        onclick: () => downloadText(fileName, crlf ? text.replace(/\r?\n/g, "\r\n") : text)
      }, icon("download"), "Download") : null
    );
  }
  function emptyFile(name) {
    return h(
      "div",
      { class: "output-empty" },
      icon("file"),
      h("p", {}, `Nothing to put in ${name} yet.`),
      h("p", { class: "muted" }, "Everything it covers is at default, so the server doesn\u2019t need this file. Change a setting and it shows up here.")
    );
  }
  function mountOutput(root) {
    let tab = uiPref("outputTab", "gus");
    const counts = {};
    const tabButtons = TABS.map((t) => {
      const count = h("span", { class: "tab-count" });
      counts[t.id] = count;
      return h("button", {
        type: "button",
        role: "tab",
        class: "tab",
        dataset: { tab: t.id },
        onclick: () => {
          tab = t.id;
          setUiPref("outputTab", tab);
          paint();
        }
      }, h("span", {}, t.label), count);
    });
    const body2 = h("div", { class: "output-body" });
    const checksBox = h("div", { class: "checks" });
    const option = (key, label, help) => h(
      "label",
      { class: "opt" },
      h("input", {
        type: "checkbox",
        checked: store.state.options[key],
        onchange: (e) => store.update((s) => {
          s.options[key] = e.target.checked;
        })
      }),
      h("span", {}, h("span", { class: "opt-label" }, label), h("span", { class: "opt-help" }, help))
    );
    root.replaceChildren(
      h(
        "div",
        { class: "output-head" },
        h("h2", {}, "Your files"),
        h("button", {
          type: "button",
          class: "icon-btn output-close",
          "aria-label": "Close",
          onclick: () => document.body.classList.remove("files-open")
        }, icon("x"))
      ),
      h("div", { class: "tabs", role: "tablist" }, tabButtons),
      body2,
      h(
        "div",
        { class: "output-foot" },
        option("omitManaged", "Leave out what my host panel sets", "Session name, passwords, ports, player slots, mods. AMP, Nitrado and similar panels usually fill these in from their own fields."),
        option("includeDefaults", "Write unchanged settings too", "Gives a complete reference file instead of only your changes.")
      )
    );
    function paint() {
      const st = store.state;
      const gus = buildGus(st);
      const game = buildGame(st);
      const cmd = buildCommand(st);
      counts.gus.textContent = gus.count || "";
      counts.game.textContent = game.count || "";
      counts.cmd.textContent = cmd.count || "";
      for (const b of tabButtons) b.setAttribute("aria-selected", String(b.dataset.tab === tab));
      const checks = runChecks(st);
      checksBox.replaceChildren(...checks.map((c) => h("div", { class: `check check-${c.level}` }, icon(c.level === "warn" ? "alert" : "info"), h("span", {}, c.text))));
      const nodes = [];
      if (checks.length) nodes.push(checksBox);
      if (tab === "gus" || tab === "game") {
        const out = tab === "gus" ? gus : game;
        const name = tab === "gus" ? "GameUserSettings.ini" : "Game.ini";
        if (!out.text) {
          nodes.push(emptyFile(name));
        } else {
          nodes.push(
            h(
              "div",
              { class: "code-head" },
              h("div", { class: "code-path" }, icon("folder"), h("span", {}, CONFIG_PATH, h("strong", {}, name))),
              actions(out.text, name)
            ),
            iniCode(out.text)
          );
        }
        nodes.push(h(
          "div",
          { class: "hint" },
          icon("info"),
          h("span", {}, tab === "gus" ? "Stop the server before you replace this file. ARK rewrites GameUserSettings.ini when it shuts down, so edits made while it runs get lost." : "Game.ini is only read at startup. Restart the server after replacing it.")
        ));
      } else {
        const parts = ["ArkAscendedServer.exe", /\s/.test(cmd.url) ? `"${cmd.url}"` : cmd.url, ...cmd.flags];
        nodes.push(
          h("div", { class: "code-head" }, h("div", { class: "code-path" }, h("span", {}, "Full launch command")), actions(cmd.full, "launch-command.txt", false)),
          cmdCode(parts)
        );
        const extraOptions = cmd.options.length ? `?${cmd.options.join("?")}` : "";
        const extraFlags = cmd.flags.join(" ");
        nodes.push(h(
          "div",
          { class: "panel-extra" },
          h("h3", {}, "Using a host panel like AMP?"),
          h("p", {}, "The panel builds the command itself. Pick the map in the panel, then add only these:"),
          extraOptions || extraFlags ? [
            extraOptions ? h("div", { class: "mini" }, h("div", { class: "mini-label" }, "Map options (after the map name)"), h("code", {}, extraOptions), actions(extraOptions)) : null,
            extraFlags ? h("div", { class: "mini" }, h("div", { class: "mini-label" }, "Extra arguments"), h("code", {}, extraFlags), actions(extraFlags)) : null
          ] : h("p", { class: "muted" }, "Nothing extra to add.")
        ));
      }
      body2.replaceChildren(...nodes);
    }
    let queued = false;
    store.subscribe(() => {
      if (queued) return;
      queued = true;
      queueMicrotask(() => {
        queued = false;
        paint();
      });
    });
    paint();
  }

  // js/import.js
  var CLIENT_SECTIONS = /* @__PURE__ */ new Set([
    "scalabilitygroups",
    "/script/shootergame.shootergameusersettings",
    "/script/engine.gameusersettings",
    "startup",
    "/script/engine.inputsettings"
  ]);
  var STAT_RE = /^(PerLevelStatsMultiplier_[A-Za-z_]+|PlayerBaseStatMultipliers)\[(\d+)\]$/i;
  function parseValue(setting, raw) {
    const v = unquote(String(raw).trim());
    switch (setting.type) {
      case "bool":
        if (/^(true|1)$/i.test(v)) return true;
        if (/^(false|0)$/i.test(v)) return false;
        return void 0;
      case "int":
      case "float": {
        if (v === "") return void 0;
        const n = Number(v);
        if (!Number.isFinite(n)) return void 0;
        return setting.type === "int" ? Math.trunc(n) : n;
      }
      case "enum": {
        const opt = setting.options?.find((o) => String(o.value).toLowerCase() === v.toLowerCase());
        return opt ? opt.value : v;
      }
      case "text":
        return v.replace(/\\n/g, "\n");
      default:
        return v;
    }
  }
  function where(setting) {
    if (setting.file === "cmd") return "the command line";
    if (setting.file === "gus") return `GameUserSettings.ini [${setting.section}]`;
    return "Game.ini";
  }
  function readRow(def, value) {
    const struct = parseStruct(value);
    if (!struct) return null;
    const lower = Object.fromEntries(Object.entries(struct).map(([k, v]) => [k.toLowerCase(), v]));
    const row = {};
    for (const f of def.fields) {
      const v = lower[f.name.toLowerCase()];
      if (v === void 0) continue;
      if (f.type === "float" || f.type === "int") {
        const n = Number(v);
        if (Number.isFinite(n)) row[f.name] = n;
      } else {
        row[f.name] = v;
      }
    }
    return def.fields.every((f) => !f.required || row[f.name]) ? row : null;
  }
  function importConfig(texts, current, { replace = true } = {}) {
    const state2 = replace ? blankState() : normalize(structuredClone(current));
    if (replace) state2.options = { ...current.options };
    const report = { applied: 0, custom: /* @__PURE__ */ new Set(), skipped: 0, warnings: [] };
    const warn = (text) => report.warnings.push(text);
    const custom = {
      gus: new Sections(),
      game: new Sections(),
      cmd: []
    };
    if (!replace) {
      custom.gus.merge(state2.custom.gus, "ServerSettings");
      custom.game.merge(state2.custom.game, GAME_SECTION);
      custom.cmd.push(...tokenize(state2.custom.cmd || ""));
    }
    const apply = (setting, raw) => {
      const v = parseValue(setting, raw);
      if (v === void 0) return false;
      setValue(state2, setting, v);
      report.applied++;
      return true;
    };
    function readIni(text, file) {
      var _a, _b, _c, _d;
      const fileName = FILES[file].name;
      const fallback = file === "gus" ? "ServerSettings" : GAME_SECTION;
      const seen = /* @__PURE__ */ new Set();
      const joinedKeys = /* @__PURE__ */ new Set();
      for (const e of parseIni(text)) {
        const section = e.section || fallback;
        if (!e.key) {
          warn(`Line ${e.line} of ${fileName} is not a setting and was ignored: \u201C${e.value.slice(0, 60)}\u201D.`);
          continue;
        }
        if (e.joined) joinedKeys.add(e.key);
        const stat = e.key.match(STAT_RE);
        if (stat) {
          const table = STAT_TABLES.find((t) => t.key.toLowerCase() === stat[1].toLowerCase());
          const index = Number(stat[2]);
          const n = Number(e.value);
          if (table && index < 12 && Number.isFinite(n)) {
            ((_a = state2.stats)[_b = table.key] ?? (_a[_b] = {}))[index] = n;
            report.applied++;
            if (file !== "game") warn(`${e.key} belongs in Game.ini, not ${fileName}. Moved it.`);
            continue;
          }
        }
        const list = STRUCT_LISTS.find((l) => l.key.toLowerCase() === e.key.toLowerCase());
        if (list) {
          const row = readRow(list, e.value);
          if (row) {
            ((_c = state2.lists)[_d = list.key] ?? (_c[_d] = [])).push(row);
            report.applied++;
            if (file !== "game") warn(`${list.key} belongs in Game.ini, not ${fileName}. Moved it.`);
            continue;
          }
        }
        const winLive = findSetting("WinLiveMaxPlayers");
        if (e.key.toLowerCase() === "maxplayers" && winLive && !findSetting("MaxPlayers")) {
          if (apply(winLive, e.value)) {
            warn(`ASA ignores MaxPlayers (${e.value}). Moved it to the -WinLiveMaxPlayers launch option, which is what sets player slots.`);
            continue;
          }
        }
        const setting = findSetting(e.key);
        if (file === "gus" && CLIENT_SECTIONS.has(section.toLowerCase())) {
          if (setting && !seen.has(setting.key) && apply(setting, e.value)) {
            seen.add(setting.key);
            warn(`${setting.key} was under [${section}], which only holds game client settings, so the server never read it. Moved it to ${where(setting)}.`);
          } else {
            report.skipped++;
          }
          continue;
        }
        if (setting) {
          if (seen.has(setting.key)) warn(`${setting.key} is set more than once in ${fileName}. Kept the last value (${e.value}).`);
          seen.add(setting.key);
          if (!apply(setting, e.value)) {
            warn(`${setting.key}=${e.value} in ${fileName} isn't a valid value, so it was kept as a custom line.`);
            custom[file].add(section, `${e.key}=${e.value}`);
            report.custom.add(e.key);
          } else if (setting.file === "cmd") {
            warn(`${setting.key} only works as a launch option, so ARK ignored it in ${fileName}. Moved it to the command line.`);
          } else if (setting.file !== file) {
            warn(`${setting.key} belongs in ${where(setting)}, not ${fileName}. Moved it.`);
          } else if (file === "gus" && setting.section.toLowerCase() !== section.toLowerCase()) {
            warn(`${setting.key} was under [${section}]. Moved it to [${setting.section}].`);
          }
          continue;
        }
        custom[file].add(section, `${e.key}=${e.value}`);
        report.custom.add(e.key);
      }
      for (const key of joinedKeys) {
        warn(`${key} in ${fileName} was split over several lines. ARK only reads one line per setting, so it was joined back into one.`);
      }
    }
    function readCommand(text) {
      for (const token of tokenize(text)) {
        if (/\.exe$/i.test(token) || /[\\/]ArkAscendedServer/i.test(token)) continue;
        if (!token.startsWith("-")) {
          const [map, ...parts] = token.split("?");
          if (map) state2.launch.map = map;
          for (const part of parts) {
            if (!part || part.toLowerCase() === "listen") continue;
            const eq2 = part.indexOf("=");
            const key2 = eq2 === -1 ? part : part.slice(0, eq2);
            const value2 = eq2 === -1 ? "True" : part.slice(eq2 + 1);
            if (key2.toLowerCase() === "port") {
              const port = Number(value2);
              if (Number.isInteger(port)) state2.launch.port = port;
              warn("?Port= in the map URL is ignored by ASA. The port is now written as a -port= flag.");
              continue;
            }
            const setting2 = findSetting(key2);
            if (setting2 && apply(setting2, value2)) {
              if (setting2.file !== "cmd") warn(`${setting2.key} was on the command line. Moved it to ${where(setting2)}, which works the same.`);
            } else {
              custom.cmd.push(`?${part}`);
              report.custom.add(key2);
            }
          }
          continue;
        }
        const body2 = token.slice(1);
        const eq = body2.indexOf("=");
        const key = eq === -1 ? body2 : body2.slice(0, eq);
        const value = eq === -1 ? "True" : body2.slice(eq + 1);
        if (key.toLowerCase() === "port") {
          const port = Number(value);
          if (Number.isInteger(port)) state2.launch.port = port;
          continue;
        }
        const setting = findSetting(key);
        if (setting && apply(setting, value)) {
          if (setting.file !== "cmd") warn(`-${key} was given as a flag. Moved it to ${where(setting)}.`);
        } else {
          custom.cmd.push(token);
          report.custom.add(key);
        }
      }
    }
    if (texts.gus?.trim()) readIni(texts.gus, "gus");
    if (texts.game?.trim()) readIni(texts.game, "game");
    if (texts.cmd?.trim()) readCommand(texts.cmd);
    state2.custom = {
      gus: custom.gus.toString().trim(),
      game: custom.game.toString().trim(),
      cmd: custom.cmd.map((t) => /\s/.test(t) ? `"${t}"` : t).join(" ")
    };
    return {
      state: state2,
      report: { ...report, custom: [...report.custom] }
    };
  }
  function detectKind(name, text) {
    if (/(^|[\\/])game\.ini$/i.test(name)) return "game";
    if (/gameusersettings|(^|[\\/])gus/i.test(name)) return "gus";
    if (/\[\s*ServerSettings\s*\]/i.test(text)) return "gus";
    if (/shootergamemode/i.test(text)) return "game";
    if (/\?listen|ArkAscendedServer|_WP\?/i.test(text)) return "cmd";
    return /\.ini$/i.test(name) ? "gus" : "cmd";
  }

  // js/ui/import-dialog.js
  var KINDS = [
    { id: "gus", label: "GameUserSettings.ini" },
    { id: "game", label: "Game.ini" },
    { id: "cmd", label: "Launch command" }
  ];
  function openImport() {
    const dlg = document.getElementById("import-dialog");
    const areas = {};
    for (const k of KINDS) {
      areas[k.id] = h("textarea", { class: "input code-input", rows: 5, spellcheck: "false", placeholder: `Paste ${k.label} here` });
    }
    const replace = h("input", { type: "checkbox", checked: true });
    const fileInput = h("input", { type: "file", multiple: true, accept: ".ini,.txt,.cfg", hidden: true, onchange: (e) => takeFiles(e.target.files) });
    async function takeFiles(files) {
      for (const file of files) {
        const text = await readFile(file);
        areas[detectKind(file.name, text)].value = text;
      }
    }
    const drop = h("button", {
      type: "button",
      class: "dropzone",
      onclick: () => fileInput.click(),
      ondragover: (e) => {
        e.preventDefault();
        drop.classList.add("over");
      },
      ondragleave: () => drop.classList.remove("over"),
      ondrop: (e) => {
        e.preventDefault();
        drop.classList.remove("over");
        takeFiles(e.dataTransfer.files);
      }
    }, icon("upload"), h("span", {}, h("strong", {}, "Drop your .ini files here"), " or click to pick them"));
    const close = () => dlg.close();
    const form = h(
      "div",
      { class: "dialog-body" },
      h("p", { class: "muted" }, "Settings split over several lines are joined back together, keys in the wrong file are moved, client-only graphics settings are skipped, and anything the builder doesn\u2019t know is kept as a custom line."),
      drop,
      fileInput,
      KINDS.map((k) => h("label", { class: "field" }, h("span", { class: "field-label" }, k.label), areas[k.id])),
      h("label", { class: "opt" }, replace, h(
        "span",
        {},
        h("span", { class: "opt-label" }, "Start from scratch"),
        h("span", { class: "opt-help" }, "Clear the builder first. Untick to apply the files on top of what you have.")
      ))
    );
    const footer = h(
      "div",
      { class: "dialog-foot" },
      h("button", { type: "button", class: "btn", onclick: close }, "Cancel"),
      h("button", {
        type: "button",
        class: "btn btn-primary",
        onclick: () => {
          const texts = Object.fromEntries(KINDS.map((k) => [k.id, areas[k.id].value]));
          if (!Object.values(texts).some((t) => t.trim())) {
            areas.gus.focus();
            return;
          }
          const { state: state2, report } = importConfig(texts, store.state, { replace: replace.checked });
          store.replace(state2);
          showReport(report);
        }
      }, "Import")
    );
    function showReport(report) {
      const stats = [
        `${report.applied} setting${report.applied === 1 ? "" : "s"} imported`,
        report.custom.length ? `${report.custom.length} kept as custom lines` : null,
        report.skipped ? `${report.skipped} client-only lines skipped` : null
      ].filter(Boolean);
      dlg.replaceChildren(
        header("Import done"),
        h(
          "div",
          { class: "dialog-body" },
          h("div", { class: "report-stats" }, stats.map((s) => h("span", { class: "pill" }, s))),
          report.warnings.length ? [h("h3", {}, "Fixed or worth a look"), h("ul", { class: "report-list" }, report.warnings.map((w) => h("li", {}, icon("alert"), h("span", {}, w))))] : h("p", {}, "No problems found."),
          report.custom.length ? h("p", { class: "muted" }, "Kept as custom lines: ", h("code", {}, report.custom.join(", ")), ". You can edit them under Advanced \u2192 Custom lines.") : null
        ),
        h("div", { class: "dialog-foot" }, h("button", { type: "button", class: "btn btn-primary", onclick: close }, "Done"))
      );
    }
    function header(title) {
      return h(
        "div",
        { class: "dialog-head" },
        h("h2", {}, title),
        h("button", { type: "button", class: "icon-btn", "aria-label": "Close", onclick: close }, icon("x"))
      );
    }
    dlg.replaceChildren(header("Import existing config"), form, footer);
    dlg.showModal();
  }

  // js/main.js
  var $ = (sel) => document.querySelector(sel);
  var main = $("#main");
  var nav = $("#sidebar");
  var search = $("#search");
  var body = document.body;
  function currentPage() {
    const id = location.hash.replace(/^#\/?/, "");
    return PAGES.some((p) => p.id === id) ? id : "server";
  }
  function render() {
    const q = search.value.trim();
    renderView(main, q ? { search: q } : { page: currentPage() });
    renderSidebar(nav, q ? null : currentPage());
  }
  window.addEventListener("hashchange", () => {
    search.value = "";
    render();
    main.scrollTop = 0;
    body.classList.remove("nav-open");
  });
  search.addEventListener("input", () => {
    render();
    main.scrollTop = 0;
  });
  document.addEventListener("keydown", (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
    if (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      search.focus();
      search.select();
    } else if (e.key === "Escape" && document.activeElement === search && search.value) {
      search.value = "";
      render();
    } else if (e.key === "Escape") {
      body.classList.remove("nav-open", "files-open");
    }
  });
  store.subscribe((state2, { structural }) => {
    if (structural) render();
    else renderSidebar(nav, search.value.trim() ? null : currentPage());
  });
  $("#search-icon").append(icon("search"));
  $("#btn-nav").append(icon("menu"));
  $("#btn-import").append(icon("upload"), h("span", { class: "btn-text" }, "Import"));
  $("#btn-files").append(icon("file"), h("span", { class: "btn-text" }, "Files"));
  $("#menu summary").append(icon("more"));
  $("#btn-nav").addEventListener("click", () => body.classList.toggle("nav-open"));
  $("#btn-files").addEventListener("click", () => body.classList.toggle("files-open"));
  $("#backdrop").addEventListener("click", () => body.classList.remove("nav-open", "files-open"));
  $("#btn-import").addEventListener("click", openImport);
  var themeBtn = $("#btn-theme");
  var systemDark = matchMedia("(prefers-color-scheme: dark)");
  var isDark = () => (document.documentElement.dataset.theme || (systemDark.matches ? "dark" : "light")) === "dark";
  function paintThemeButton() {
    themeBtn.replaceChildren(icon(isDark() ? "sun" : "moon"));
    themeBtn.title = isDark() ? "Switch to light mode" : "Switch to dark mode";
  }
  themeBtn.addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("ark-settings:theme", next);
    } catch {
    }
    paintThemeButton();
  });
  systemDark.addEventListener("change", paintThemeButton);
  paintThemeButton();
  var menu = $("#menu");
  var presetInput = $("#preset-file");
  var passwordKeys = SETTINGS2.filter((s) => s.type === "password").map((s) => s.key);
  document.addEventListener("click", (e) => {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });
  menu.addEventListener("click", (e) => {
    const action = e.target.closest("[data-action]")?.dataset.action;
    if (!action) return;
    menu.open = false;
    if (action === "save-preset") {
      const state2 = structuredClone(store.state);
      for (const key of passwordKeys) delete state2.values[key];
      const preset = { app: "ark-settings", version: 1, savedAt: (/* @__PURE__ */ new Date()).toISOString(), state: state2 };
      downloadText("ark-settings-preset.json", JSON.stringify(preset, null, 2), "application/json");
      toast("Preset saved. Passwords were left out.");
    } else if (action === "load-preset") {
      presetInput.click();
    } else if (action === "reset-all") {
      if (confirm("Reset every setting to default? This clears the builder in this browser.")) {
        store.replace({ ...blankState(), options: store.state.options });
        toast("Everything is back to default");
      }
    }
  });
  presetInput.addEventListener("change", async () => {
    const file = presetInput.files[0];
    presetInput.value = "";
    if (!file) return;
    try {
      const data = JSON.parse(await readFile(file));
      if (data?.app !== "ark-settings" || !data.state) throw new Error("not a preset");
      const kept = Object.fromEntries(passwordKeys.filter((k) => k in store.state.values).map((k) => [k, store.state.values[k]]));
      store.replace({ ...data.state, values: { ...data.state.values || {}, ...kept } });
      toast(`Loaded ${file.name}`);
    } catch {
      toast("That file isn\u2019t an ARK Settings preset.", { level: "warn" });
    }
  });
  mountOutput($("#output"));
  render();
})();
