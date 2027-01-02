// Copy button script
document.querySelectorAll(".copy-btn").forEach((button) => {
    button.addEventListener("click", async () => {
        const targetId = button.dataset.copy;
        if (!targetId) return;

        const text = document.getElementById(targetId)?.textContent?.trim();
        if (!text) return;

        try {
            await navigator.clipboard.writeText(text);

            button.textContent = "Copied!";

            setTimeout(() => {
                button.textContent = "Copy";
            }, 2000);
        } catch (err) {
            console.error("Failed to copy text:", err);
            button.textContent = "Failed";
        }
    });
});

// Nav/bottom header scaling script
const headerBottom = document.querySelector(".header-bottom");
const nav = document.querySelector("nav");
const main = document.querySelector("main");

function scaleHeaderBottom() {
    const mainRect = main.getBoundingClientRect();
    const mainPaddingRight = parseFloat(getComputedStyle(main).paddingRight);
    const rightLimit = mainRect.right - mainPaddingRight;
    const navLeft = headerBottom.offsetLeft + nav.offsetLeft;
    const availableWidth = rightLimit - navLeft;
    const navWidth = nav.offsetWidth;
    const scale = Math.min(1, availableWidth / navWidth);

    headerBottom.style.transform = `scale(${scale})`;
    headerBottom.style.transformOrigin = `${nav.offsetLeft}px bottom`;
}

let scaleFrame = 0;

function scheduleScaleHeaderBottom() {
    cancelAnimationFrame(scaleFrame);
    scaleFrame = requestAnimationFrame(() => {
        scaleFrame = 0;
        scaleHeaderBottom();
    });
}

const observer = new ResizeObserver(scheduleScaleHeaderBottom);
observer.observe(headerBottom);
observer.observe(nav);
observer.observe(main);
observer.observe(document.documentElement);
window.addEventListener("resize", scheduleScaleHeaderBottom);
window.visualViewport?.addEventListener("resize", scheduleScaleHeaderBottom);
scheduleScaleHeaderBottom();



// Leaderboards

const leaderboardConfig = {
    playtime: {
        endpoint: "playtime",
        format: player => `${player.total_hours} hrs`
    },

    deaths: {
        endpoint: "deaths",
        format: player => `${player.total_deaths}`
    },

    mined: {
        endpoint: "mined",
        format: player => `${player.total_blocks_mined}`
    }
};

const API_BASE = "https://smp.seafloorsegue.net/api/leaderboards";

async function loadLeaderboard(statistic) {
    const config = leaderboardConfig[statistic];

    if (!config) {
        console.error(`Unknown leaderboard: ${statistic}`);
        return;
    }

    const section = document.getElementById(`leaderboard-${statistic}`);
    const loading = section.querySelector(".loading");
    const error = section.querySelector(".error");
    const table = section.querySelector("table");
    const tbody = table.querySelector("tbody");

    try {
        const response = await fetch(`${API_BASE}/${config.endpoint}`);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        tbody.replaceChildren();

        // Display top 5 and last player
        const players = data.players.length > 6
            ? [...data.players.slice(0, 5), data.players[data.players.length - 1]]
            : data.players;

        players.forEach(player => {
            const row = document.createElement("tr");

            const rank = document.createElement("td");
            rank.textContent = player.rank;

            const avatar = document.createElement("td");

            const avatarImage = document.createElement("img");
            avatarImage.src = `https://smp.seafloorsegue.net/api/players/${player.uuid}/face`;
            avatarImage.alt = "";
            avatarImage.width = 32;
            avatarImage.height = 32;

            avatar.appendChild(avatarImage);

            const username = document.createElement("td");
            username.textContent = player.username;

            const value = document.createElement("td");
            value.textContent = config.format(player);

            row.append(rank, avatar, username, value);
            tbody.appendChild(row);
        });

        loading.hidden = true;
        table.hidden = false;

    } catch (err) {
        console.error(`Failed to load ${statistic} leaderboard:`, err);

        loading.hidden = true;
        error.textContent = "Unable to load leaderboard.";
        error.hidden = false;
    }
}

loadLeaderboard("playtime");
loadLeaderboard("deaths");
loadLeaderboard("distance");
loadLeaderboard("jumps");
loadLeaderboard("mined");
loadLeaderboard("crafts");

loadLeaderboard("breeding");
loadLeaderboard("fishing");
loadLeaderboard("villager");
loadLeaderboard("plants");
loadLeaderboard("music");
loadLeaderboard("cake");
