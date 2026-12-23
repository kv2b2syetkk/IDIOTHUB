
const terminal = document.getElementById("terminal");
const input = document.getElementById("command");

let spamTimer = null;
let loopTimer = null;
let history = [];
let historyIndex = 0;
let customCommands = {};
let aliases = {};
let chaos = false;

const emojis = ["💀","😭","🔥","✨️","🗿","💅","👀","🤡","🤑","🦆","🍌","🚽"];

function print(value, type = "") {
    const line = document.createElement("div");
    line.className = "output " + type;
    line.textContent = String(value);
    terminal.appendChild(line);
    terminal.scrollTop = terminal.scrollHeight;

    while (terminal.children.length > 500) terminal.firstChild.remove();
}

function randomEmoji() {
    return emojis[Math.floor(Math.random() * emojis.length)];
}

function spamEmotes() {
    if (spamTimer) return print("SPAM ALREADY ACTIVE!");
    spamTimer = setInterval(() => {
        print(Array.from({length:12}, randomEmoji).join(" "));
    }, 120);
    print("EMOTE SPAM ACTIVATED!");
}

function stopSpam() {
    clearInterval(spamTimer);
    spamTimer = null;
    print("SPAM STOPPED.");
}

const commands = {
    help: () => showHelp(),
    clear: () => terminal.innerHTML = "",
    about: () => print("IDIOTHUB: THE MOST USELESS CONSOLE."),
    version: () => print("VERSION 4.0"),
    status: () => print("SYSTEM ONLINE"),
    ping: () => print("PONG!"),
    hello: () => print("HELLO IDIOT 💀"),
    time: () => print(new Date().toLocaleTimeString()),
    date: () => print(new Date().toDateString()),
    joke: () => print("404: HUMOUR NOT FOUND"),
    meme: () => print("BRO WHAT 💀"),
    rickroll: () => print("NEVER GONNA GIVE YOU UP"),
    dance: () => print("🕺💃🕺💃🕺"),
    banana: () => print("🍌 BANANA MODE"),
    duck: () => print("🦆 QUACK"),
    sus: () => print("ඞ"),
    iq: () => print("IQ: 2"),
    brain: () => print("BRAIN NOT FOUND"),
    money: () => print("$999999999"),
    rich: () => print("FICTIONALLY RICH 🤑"),
    hack: () => print("ACCESS DENIED."),
    scan: () => print("SCAN COMPLETE."),
    firewall: () => print("FIREWALL ACTIVE."),
    matrix: () => print("01001000 01000101 01001100 01010000"),
    reboot: () => print("REBOOT SIMULATION COMPLETE."),
    shutdown: () => print("SHUTDOWN SIMULATION ONLY."),
    explosion: () => print("💥 BOOM!"),
    party: () => print("🎉🎉🎉🎉🎉"),
    spam: () => spamEmotes(),
    stop: () => stopSpam(),
    glitch: () => {
        document.body.style.filter = "invert(1)";
        print("GLITCH ACTIVATED");
    },
    normal: () => {
        document.body.style.filter = "none";
        document.body.style.transform = "none";
        print("NORMAL MODE");
    },
    disco: () => {
        document.body.style.filter = "hue-rotate(180deg)";
        print("DISCO MODE 🪩");
    },
    rainbow: () => {
        document.body.style.filter = "hue-rotate(90deg)";
        print("RAINBOW MODE");
    },
    shake: () => {
        document.body.animate([
            {transform:"translateX(-8px)"},
            {transform:"translateX(8px)"},
            {transform:"translateX(0)"}
        ], {duration:200,iterations:8});
        print("SHAKE!");
    }
};

function showHelp() {
    print("=== IDIOTHUB COMMANDS ===");
    print(Object.keys(commands).join(", "));
    print("CUSTOM: cmd create, cmd delete, cmd list");
    print("OTHER: alias, repeat, loop, history, search");
    print("SECRETS: matrixx, potato, universe");
}

function execute(raw) {
    const parts = raw.trim().split(/\s+/);
    const cmd = parts[0]?.toLowerCase();
    const args = parts.slice(1);
    const arg = args.join(" ");

    if (aliases[cmd]) {
        return execute(aliases[cmd] + (arg ? " " + arg : ""));
    }

    if (commands[cmd]) return commands[cmd]();

    if (customCommands[cmd]) {
        return print(customCommands[cmd]);
    }

    if (cmd === "cmd" && args[0] === "create") {
        const name = args[1];
        const value = args.slice(2).join(" ");

        if (!name || !value) {
            return print("Usage: cmd create NAME MESSAGE");
        }

        customCommands[name.toLowerCase()] = value;
        print("CUSTOM COMMAND CREATED: " + name);
        return;
    }

    if (cmd === "cmd" && args[0] === "delete") {
        const name = args[1]?.toLowerCase();
        if (customCommands[name]) {
            delete customCommands[name];
            print("COMMAND DELETED: " + name);
        } else print("COMMAND NOT FOUND");
        return;
    }

    if (cmd === "cmd" && args[0] === "list") {
        print(Object.keys(customCommands).join(", ") || "NO CUSTOM COMMANDS");
        return;
    }

    if (cmd === "alias") {
        if (args[0] === "list") {
            print(JSON.stringify(aliases, null, 2));
            return;
        }

        const name = args[0]?.toLowerCase();
        const target = args.slice(1).join(" ");

        if (!name || !target) {
            return print("Usage: alias NAME COMMAND");
        }

        aliases[name] = target;
        print("ALIAS CREATED: " + name + " -> " + target);
        return;
    }

    if (cmd === "repeat") {
        const amount = Math.min(100, Math.max(1, Number(args[0]) || 1));
        const action = args.slice(1).join(" ");

        if (!action) return print("Usage: repeat 10 joke");

        for (let i = 0; i < amount; i++) {
            print("[" + (i + 1) + "] " + action);
            execute(action);
        }
        return;
    }

    if (cmd === "loop") {
        if (args[0] === "stop") {
            clearInterval(loopTimer);
            loopTimer = null;
            print("LOOP STOPPED.");
            return;
        }

        const action = args.join(" ");
        if (!action) return print("Usage: loop joke");

        clearInterval(loopTimer);
        let count = 0;

        loopTimer = setInterval(() => {
            if (++count > 100) {
                clearInterval(loopTimer);
                loopTimer = null;
                print("LOOP LIMIT REACHED.");
                return;
            }
            execute(action);
        }, 1000);

        print("LOOP STARTED.");
        return;
    }

    if (cmd === "history") {
        history.forEach((item, i) => print((i + 1) + ". " + item));
        return;
    }

    if (cmd === "search") {
        const found = Object.keys(commands).filter(x =>
            x.includes(args.join(" ").toLowerCase())
        );
        print(found.join(", ") || "NO RESULTS");
        return;
    }

    if (cmd === "random" && args[0] === "command") {
        const keys = Object.keys(commands);
        const selected = keys[Math.floor(Math.random() * keys.length)];
        print("RANDOM COMMAND: " + selected);
        execute(selected);
        return;
    }

    // SECRET COMMANDS
    if (cmd === "matrixx") {
        print("01010101 01010000 01010011 01001001 01001100");
        print("THE MATRIX KNOWS YOU.");
        return;
    }

    if (cmd === "potato") {
        print("🥔 THE POTATO HAS AWAKENED.");
        return;
    }

    if (cmd === "universe") {
        print("🌌 UNIVERSE NOT FOUND.");
        return;
    }

    if (cmd === "text") {
        if (args[0] === "spam") {
            const message = args.slice(1).join(" ") || "IDIOTHUB";
            for (let i = 0; i < 30; i++) print(message);
            return;
        }
    }

    if (cmd === "emote") {
        if (args[0] === "spam") return spamEmotes();
        if (args[0] === "stop") return stopSpam();

        if (args[0] === "random") {
            return print(Array.from({length:20}, randomEmoji).join(" "));
        }

        if (args[0] === "bomb" || args[0] === "tsunami") {
            return print(Array.from({length:150}, randomEmoji).join(" "));
        }

        const amount = Number(args[0]);
        if (Number.isInteger(amount) && amount > 0) {
            return print(Array.from({length:Math.min(amount,1000)}, randomEmoji).join(" "));
        }
    }

    if (cmd === "uppercase") return print(arg.toUpperCase());
    if (cmd === "lowercase") return print(arg.toLowerCase());
    if (cmd === "reverse") return print([...arg].reverse().join(""));

    if (cmd === "background") {
        const colors = ["red","blue","purple","pink","black","orange"];
        document.body.style.background =
            args[0] === "random"
                ? colors[Math.floor(Math.random() * colors.length)]
                : args[0];
        print("BACKGROUND UPDATED.");
        return;
    }

    if (cmd === "color") {
        document.body.style.color = args[0] || "#00ff88";
        print("COLOR UPDATED.");
        return;
    }

    if (cmd === "screen") {
        const action = args[0];

        if (action === "normal") {
            document.body.style.filter = "none";
            document.body.style.transform = "none";
        } else if (action === "rotate") {
            document.body.style.transform = "rotate(180deg)";
        } else if (action === "flip") {
            document.body.style.transform = "scaleX(-1)";
        } else if (action === "blur") {
            document.body.style.filter = "blur(4px)";
        } else if (action === "zoom") {
            document.body.style.transform = "scale(1.2)";
        } else return print("UNKNOWN SCREEN EFFECT");

        print("SCREEN EFFECT: " + action);
        return;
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
        const match = Object.keys(commands).find(c =>
            c.startsWith(input.value.toLowerCase())
        );
        if (match) input.value = match;
    }
});

print("IDIOTHUB v4.0 INITIALIZED.");
print("Type help to access commands.");
