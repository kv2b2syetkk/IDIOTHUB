
const terminal = document.getElementById("terminal");
const input = document.getElementById("command");

function print(text, type = "") {
    const line = document.createElement("div");
    line.className = "output " + type;
    line.textContent = text;
    terminal.appendChild(line);
    terminal.scrollTop = terminal.scrollHeight;
}

function runCommand() {
    const raw = input.value.trim();
    if (!raw) return;

    print("root@idiothub:~$ " + raw);
    input.value = "";

    const cmd = raw.toLowerCase();

    if (cmd === "help") {
        print(`
AVAILABLE COMMANDS

SYSTEM:
help, clear, about, version, status

EMOTES:
emote spam, emote stop, emote rainbow,
emote tsunami, emoji rain

CHAOS:
chaos, glitch, shake, disco

FUN:
rickroll, joke, dance, meme

Try: emote spam
        `);
    }

    else if (cmd === "clear") {
        terminal.innerHTML = "";
    }

    else if (cmd === "about") {
        print("IDIOTHUB: The world's least necessary admin console.");
    }

    else if (cmd === "version") {
        print("IDIOTHUB TERMINAL v1.0.0");
    }

    else if (cmd === "status") {
        print("SYSTEM: ONLINE | IDIOT LEVEL: 100%");
    }

    else if (cmd === "rickroll") {
        print("NEVER GONNA GIVE YOU UP 💀");
    }

    else if (cmd === "joke") {
        print("Why did the computer go to the doctor? It had a virus. 💀");
    }

    else if (cmd === "dance") {
        print("🕺💃🕺💃🕺💃");
    }

    else if (cmd === "emote spam") {
        print("💀😭🔥✨️🗿💅🤡👀".repeat(12));
    }

    else if (cmd === "emote tsunami") {
        print("🌊💀🌊😭🌊🔥🌊✨️".repeat(20));
    }

    else if (cmd === "emoji rain") {
        print("😭\n💀\n✨️\n🔥\n🗿\n💅\n👀".repeat(10));
    }

    else if (cmd === "glitch") {
        document.body.style.filter = "hue-rotate(120deg)";
        print("GLITCH ACTIVATED.");
    }

    else if (cmd === "shake") {
        document.body.animate([
            { transform: "translateX(-5px)" },
            { transform: "translateX(5px)" },
            { transform: "translateX(0)" }
        ], { duration: 300, iterations: 5 });
        print("SCREEN SHAKE!");
    }

    else if (cmd === "disco") {
        document.body.style.background =
            document.body.style.background === "purple"
            ? "#080808" : "purple";
        print("🪩 DISCO MODE!");
    }

    else if (cmd === "chaos") {
        print("💀 CHAOS ACTIVATED 💀");
        document.body.style.filter = "hue-rotate(180deg)";
    }

    else {
        print("Unknown command: " + raw, "error");
    }
}

input.addEventListener("keydown", e => {
    if (e.key === "Enter") runCommand();
});
