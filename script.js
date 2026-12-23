
const terminal = document.getElementById("terminal");
const input = document.getElementById("command");

let spamTimer = null;
let history = [];
let historyIndex = 0;
let chaosMode = false;

const emojis = ["💀","😭","🔥","✨️","🗿","💅","👀","🤡","🤑","🦆","🍌","🚽"];

const commands = {
  help: () => {
    print("=== IDIOTHUB COMMAND DATABASE ===");
    Object.keys(commands).forEach(c => print("• " + c));
    print("TOTAL COMMANDS: " + Object.keys(commands).length);
  },

  clear: () => terminal.innerHTML = "",
  about: () => print("IDIOTHUB - THE HOME OF ABSOLUTE NONSENSE."),
  version: () => print("IDIOTHUB v2.0.0"),
  status: () => print("SYSTEM ONLINE | IDIOT LEVEL: MAXIMUM"),
  ping: () => print("PONG! 🏓"),
  hello: () => print("HELLO, IDIOT."),
  hi: () => print("HELLO 👀"),
  whoami: () => print("root@idiothub"),
  date: () => print(new Date().toString()),
  time: () => print(new Date().toLocaleTimeString()),
  random: () => print(Math.random().toString()),
  coinflip: () => print(Math.random() > .5 ? "HEADS" : "TAILS"),
  dice: () => print("🎲 " + (Math.floor(Math.random()*6)+1)),
  joke: () => print("Your computer has more intelligence than this command."),
  meme: () => print("BRO WHAT 💀"),
  rickroll: () => print("NEVER GONNA GIVE YOU UP 🕺"),
  dance: () => print("🕺💃🕺💃🕺💃"),
  cry: () => print("😭😭😭😭😭"),
  laugh: () => print("HAHAHAHA 💀"),
  bruh: () => print("BRUUUUUH"),
  sus: () => print("ඞ SUS"),
  banana: () => print("🍌 BANANA MODE"),
  duck: () => print("🦆 QUACK QUACK"),
  amongus: () => print("ඞ"),
  skillissue: () => print("SKILL ISSUE 💀"),
  brain: () => print("BRAIN NOT FOUND"),
  iq: () => print("IQ: 2"),
  money: () => print("$999999999"),
  rich: () => print("YOU ARE NOW FICTIONALLY RICH 🤑"),
  poor: () => print("BALANCE: 0"),
  shop: () => print("SHOP IS CLOSED. THE OWNER IS A POTATO."),
  admin: () => print("ADMIN PRIVILEGES: SIMULATED"),
  godmode: () => print("GODMODE ACTIVATED (VISUAL ONLY)"),
  ban: () => print("SIMULATED BAN COMMAND."),
  kick: () => print("SIMULATED KICK COMMAND."),
  unban: () => print("USER UNBANNED (SIMULATED)."),
  mute: () => print("USER MUTED (SIMULATED)."),
  unmute: () => print("USER UNMUTED (SIMULATED)."),
  warn: () => print("WARNING ISSUED (SIMULATED)."),
  reboot: () => print("REBOOT SIMULATION COMPLETE."),
  shutdown: () => print("SHUTDOWN SIMULATION ONLY."),
  restart: () => print("RESTART COMPLETE."),
  scan: () => print("SCAN COMPLETE. 0 THREATS FOUND."),
  firewall: () => print("FIREWALL STATUS: ACTIVE"),
  matrix: () => print("01001000 01000101 01001100 01010000"),
  decrypt: () => print("DECRYPTION SIMULATION COMPLETE."),
  encrypt: () => print("ENCRYPTION SIMULATION COMPLETE."),
  hack: () => print("ACCESS DENIED. NICE TRY 💀"),
  virus: () => print("FAKE VIRUS DETECTED."),
  clean: () => print("CLEANING COMPLETED."),
  gravity: () => print("GRAVITY SET (SIMULATED)."),
  teleport: () => print("TELEPORTATION FAILED. WRONG UNIVERSE."),
  weather: () => print("FORECAST: 100% CHANCE OF IDIOTS."),
  earthquake: () => print("🌍 EARTHQUAKE SIMULATION."),
  explosion: () => print("💥 BOOOOOOM"),
  disco: () => {
    document.body.style.filter = "hue-rotate(180deg)";
    print("🪩 DISCO MODE!");
  },
  glitch: () => {
    document.body.style.filter = "invert(1)";
    print("GLITCH MODE.");
  },
  normal: () => {
    document.body.style.filter = "none";
    document.body.style.transform = "none";
    print("NORMAL MODE RESTORED.");
  },
  shake: () => {
    document.body.animate([
      {transform:"translateX(-8px)"},
      {transform:"translateX(8px)"},
      {transform:"translateX(0)"}
    ],{duration:200,iterations:8});
    print("SCREEN SHAKE!");
  },
  rainbow: () => {
    document.body.style.filter = "hue-rotate(180deg)";
    print("RAINBOW ACTIVATED 🌈");
  },
  party: () => print("🎉🎉🎉🎉🎉🎉🎉"),
  spam: () => startSpam(),
  stop: () => stopSpam(),
  "emote spam": () => startSpam(),
  "emote stop": () => stopSpam(),
  "emote tsunami": () => {
    print("🌊💀😭🔥✨️🗿💅".repeat(100));
  },
  "emoji rain": () => startSpam(),
  "chaos mode": () => {
    chaosMode = !chaosMode;
    print("CHAOS: " + (chaosMode ? "ON" : "OFF"));
    if (chaosMode) startSpam();
    else stopSpam();
  },
  reset: () => {
    stopSpam();
    document.body.style.filter = "none";
    document.body.style.transform = "none";
    chaosMode = false;
    print("RESET COMPLETE.");
  }
};

function print(text, type = "") {
  const line = document.createElement("div");
  line.className = "output " + type;
  line.textContent = text;
  terminal.appendChild(line);
  terminal.scrollTop = terminal.scrollHeight;
}

function startSpam() {
  if (spamTimer) return print("SPAM ALREADY ACTIVE!");
  print("EMOTE SPAM ACTIVATED 💀");
  spamTimer = setInterval(() => {
    const line = Array.from({length:12}, () =>
      emojis[Math.floor(Math.random()*emojis.length)]
    ).join(" ");
    print(line);
  }, 120);
}

function stopSpam() {
  if (spamTimer) clearInterval(spamTimer);
  spamTimer = null;
  print("SPAM STOPPED.");
}

function runCommand() {
  const raw = input.value.trim();
  if (!raw) return;

  history.push(raw);
  historyIndex = history.length;
  print("root@idiothub:~$ " + raw);

  input.value = "";

  const cmd = raw.toLowerCase();
  const action = commands[cmd];

  if (action) action();
  else print("UNKNOWN COMMAND: " + raw + " | TYPE help", "error");
}

input.addEventListener("keydown", e => {
  if (e.key === "Enter") runCommand();

  if (e.key === "ArrowUp") {
    e.preventDefault();
    historyIndex = Math.max(0, historyIndex - 1);
    input.value = history[historyIndex] || "";
  }

  if (e.key === "ArrowDown") {
    e.preventDefault();
    historyIndex = Math.min(history.length, historyIndex + 1);
    input.value = history[historyIndex] || "";
  }

  if (e.key === "Tab") {
    e.preventDefault();
    const matches = Object.keys(commands).filter(c =>
      c.startsWith(input.value.toLowerCase())
    );
    if (matches.length) input.value = matches[0];
  }
});
