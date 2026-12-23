
const terminal = document.getElementById("terminal");
const input = document.getElementById("command");

let spamTimer = null;
let spamCount = 0;
let history = [];
let historyIndex = 0;
let chaos = false;
let countdownTimer = null;

const emojis = ["💀","😭","🔥","✨️","🗿","💅","👀","🤡","🤑","🦆","🍌","🚽","😭","👽","🧌"];

function print(value, type = "") {
    const line = document.createElement("div");
    line.className = "output " + type;
    line.textContent = String(value);
    terminal.appendChild(line);
    terminal.scrollTop = terminal.scrollHeight;

    while (terminal.children.length > 500) {
        terminal.firstChild.remove();
    }
}

function randomEmoji() {
    return emojis[Math.floor(Math.random() * emojis.length)];
}

function spamEmotes(amount = 12) {
    if (spamTimer) return print("SPAM ALREADY RUNNING!");

    spamTimer = setInterval(() => {
        print(Array.from({length: amount}, randomEmoji).join(" "));
    }, 120);

    print("EMOTE SPAM ACTIVATED 💀", "success");
}

function stopSpam() {
    clearInterval(spamTimer);
    spamTimer = null;
    print("SPAM STOPPED.");
}

function screenReset() {
    document.body.style.filter = "none";
    document.body.style.transform = "none";
    document.body.style.background = "#080808";
    document.body.style.color = "#00ff88";
}

const simple = {
    help: () => showHelp(),
    about: () => print("IDIOTHUB - THE INTERNET'S WORST IDEA."),
    version: () => print("IDIOTHUB v3.0.0"),
    status: () => print("SYSTEM ONLINE | IDIOT LEVEL: 999%"),
    ping: () => print("PONG! 🏓"),
    hello: () => print("HELLO IDIOT 👀"),
    hi: () => print("SUP 💀"),
    whoami: () => print("root@idiothub"),
    date: () => print(new Date().toString()),
    time: () => print(new Date().toLocaleTimeString()),
    random: () => print(Math.random()),
    dice: () => print("🎲 " + (Math.floor(Math.random()*6)+1)),
    coinflip: () => print(Math.random() > .5 ? "HEADS" : "TAILS"),
    joke: () => print("Why is the computer smart? It has no human owner."),
    meme: () => print("BRO WHAT 💀"),
    rickroll: () => print("NEVER GONNA GIVE YOU UP 🕺"),
    dance: () => print("🕺💃🕺💃🕺💃"),
    cry: () => print("😭".repeat(15)),
    laugh: () => print("HAHAHAHAHAHA 💀"),
    bruh: () => print("BRUUUUUUUH"),
    sus: () => print("ඞ SUS"),
    banana: () => print("🍌 BANANA MODE"),
    duck: () => print("🦆 QUACK"),
    amongus: () => print("ඞ"),
    skillissue: () => print("SKILL ISSUE"),
    brain: () => print("BRAIN NOT FOUND"),
    iq: () => print("IQ: 2"),
    money: () => print("$999999999"),
    rich: () => print("FICTIONALLY RICH 🤑"),
    poor: () => print("BALANCE: 0"),
    shop: () => print("SHOP CLOSED."),
    admin: () => print("SIMULATED ADMIN PANEL"),
    godmode: () => print("GODMODE ACTIVATED (LOCAL SIMULATION)"),
    reboot: () => print("REBOOT SIMULATION COMPLETE"),
    shutdown: () => print("SHUTDOWN SIMULATION ONLY"),
    restart: () => print("RESTART COMPLETE"),
    scan: () => print("SCAN COMPLETE. 0 THREATS."),
    firewall: () => print("FIREWALL ACTIVE"),
    matrix: () => print("01001000 01000101 01001100 01010000"),
    decrypt: () => print("DECRYPTION SIMULATION COMPLETE"),
    encrypt: () => print("ENCRYPTION SIMULATION COMPLETE"),
    hack: () => print("ACCESS DENIED 💀"),
    virus: () => print("FAKE VIRUS DETECTED"),
    clean: () => print("CLEANING COMPLETE"),
    gravity: () => print("GRAVITY SIMULATION"),
    teleport: () => print("WRONG UNIVERSE"),
    weather: () => print("100% CHANCE OF IDIOTS"),
    explosion: () => print("💥 BOOOOOOM"),
    party: () => print("🎉🎉🎉🎉🎉"),
    spam: () => spamEmotes(),
    stop: () => stopSpam(),
    normal: () => {
        screenReset();
        print("NORMAL MODE RESTORED.");
    },
    glitch: () => {
        document.body.style.filter = "invert(1)";
        print("GLITCH ACTIVATED");
    },
    rainbow: () => {
        document.body.style.animation = "idiotRainbow 2s linear infinite";
        print("RAINBOW MODE 🌈");
    },
    disco: () => {
        document.body.style.filter = "hue-rotate(180deg)";
        print("DISCO TIME 🪩");
    },
    shake: () => {
        document.body.animate([
            {transform:"translateX(-8px)"},
            {transform:"translateX(8px)"},
            {transform:"translateX(0)"}
        ], {duration:200,iterations:8});
        print("SHAKE!");
    },
    reset: () => {
        stopSpam();
        screenReset();
        chaos = false;
        print("RESET COMPLETE");
    },
    ascii: () => print(`
  _____ _____ _____ _____
 |_   _|   __|   __|_   _|
   | | |   __|__   | | |
   |_| |_____|_____| |_|
       IDIOTHUB
    `)
};

function showHelp(category = "") {
    const groups = {
        system: "help, clear, about, version, status, ping, date, time, whoami, reboot, shutdown, restart",
        emote: "emote spam, emote stop, emote random, emote bomb, emote tsunami, emoji rain",
        screen: "screen shake, screen flip, screen rotate, screen blur, screen zoom, screen normal",
        text: "text spam, uppercase, lowercase, reverse, title, alert",
        fun: "joke, meme, rickroll, dance, cry, laugh, sus, banana, duck, amongus",
        chaos: "chaos, glitch, rainbow, disco, explosion, party, background random",
        admin: "admin, godmode, ban, kick, unban, mute, unmute, warn",
        dev: "ascii, random, dice, coinflip, matrix, encrypt, decrypt, scan"
    };

    if (category) {
        print(groups[category] || "UNKNOWN CATEGORY");
        return;
    }

    print("=== IDIOTHUB COMMANDS ===");
    Object.entries(groups).forEach(([name, commands]) => {
        print("\n[" + name.toUpperCase() + "]\n" + commands);
    });
    print("\nUse help system / help emote / help screen etc.");
}

function execute(raw) {
    const parts = raw.trim().split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);
    const arg = args.join(" ");

    if (cmd === "clear") {
        terminal.innerHTML = "";
        return;
    }

    if (cmd === "help") return showHelp(args[0]);

    if (simple[cmd]) return simple[cmd]();

    if (cmd === "emote") {
        const action = args[0];

        if (action === "spam") return spamEmotes();
        if (action === "stop") return stopSpam();

        if (action === "random") {
            return print(Array.from({length:20}, randomEmoji).join(" "));
        }

        if (action === "bomb" || action === "tsunami") {
            return print(Array.from({length:150}, randomEmoji).join(" "));
        }

        const amount = Number(action);
        if (Number.isInteger(amount) && amount > 0) {
            return print(Array.from({length:Math.min(amount,1000)}, randomEmoji).join(" "));
        }
    }

    if (cmd === "emoji" && args[0] === "rain") {
        return spamEmotes(5);
    }

    if (cmd === "text") {
        if (args[0] === "spam") {
            const message = args.slice(1).join(" ") || "IDIOTHUB";
            for (let i=0; i<30; i++) print(message);
            return;
        }
    }

    if (cmd === "uppercase") return print(arg.toUpperCase());
    if (cmd === "lowercase") return print(arg.toLowerCase());
    if (cmd === "reverse") return print([...arg].reverse().join(""));
    if (cmd === "title") {
        document.title = arg || "IDIOTHUB";
        return print("TITLE UPDATED.");
    }

    if (cmd === "alert") {
        alert(arg || "IDIOTHUB ALERT 💀");
        return print("ALERT CLOSED.");
    }

    if (cmd === "color") {
        document.body.style.color = args[0] || "#00ff88";
        return print("COLOR UPDATED.");
    }

    if (cmd === "background") {
        const colors = ["red","blue","purple","pink","black","orange","green"];
        document.body.style.background =
            args[0] === "random"
            ? colors[Math.floor(Math.random()*colors.length)]
            : args[0] || "#080808";
        return print("BACKGROUND UPDATED.");
    }

    if (cmd === "screen") {
        const action = args[0];

        if (action === "shake") {
            simple.shake();
            return;
        }

        if (action === "flip") document.body.style.transform = "scaleX(-1)";
        else if (action === "rotate") document.body.style.transform = "rotate(180deg)";
        else if (action === "blur") document.body.style.filter = "blur(4px)";
        else if (action === "zoom") document.body.style.transform = "scale(1.2)";
        else if (action === "normal") screenReset();
        else return print("UNKNOWN SCREEN COMMAND", "error");

        print("SCREEN EFFECT: " + action);
        return;
    }

    if (cmd === "countdown") {
        const seconds = Math.min(300, Math.max(1, Number(args[0]) || 10));
        clearInterval(countdownTimer);
        let remaining = seconds;
        print("COUNTDOWN: " + remaining);

        countdownTimer = setInterval(() => {
            remaining--;
            print(remaining > 0 ? remaining : "TIME'S UP! ⏰");
            if (remaining <= 0) clearInterval(countdownTimer);
        }, 1000);
        return;
    }

    if (cmd === "math" && args[0] === "random") {
        return print(Math.floor(Math.random()*100000));
    }

    if (cmd === "chaos") {
        chaos = !chaos;
        if (chaos) spamEmotes(5);
        else stopSpam();
        return print("CHAOS: " + (chaos ? "ON" : "OFF"));
    }

    if (cmd === "ban" || cmd === "kick" || cmd === "mute" ||
        cmd === "unban" || cmd === "unmute" || cmd === "warn") {
        return print("SIMULATION: " + cmd.toUpperCase() + " " + (arg || "UNKNOWN USER"));
    }

    print("UNKNOWN COMMAND: " + raw, "error");
}

function runCommand() {
    const raw = input.value.trim();
    if (!raw) return;

    history.push(raw);
    historyIndex = history.length;

    print("root@idiothub:~$ " + raw);
    input.value = "";
    execute(raw);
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
        const match = Object.keys(simple).find(c =>
            c.startsWith(input.value.toLowerCase())
        );
        if (match) input.value = match;
    }
});

print("IDIOTHUB v3.0.0 INITIALIZED.");
print("Type help to access the command database.");
