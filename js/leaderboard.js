Chart.defaults.global.defaultFontFamily = "'PT Sans', sans-serif";
Chart.defaults.global.elements.point.backgroundColor = "white";

const GREEN_SPHERE_URL = "img/Green_sphere.svg.png";
const charts = {};
let allRegions = [];
let currentDailyDate = moment("2019-12-25T04:57:59.348Z");

const leaderboardData = {
  "Nordic93": {"regionNumber": 89, "blockCount": 1451302, "lastOnline": "2019-12-24T22:29:11.659Z", "altCount": 2},
  "Babbaj": {"regionNumber": 207, "blockCount": 2967619, "lastOnline": "2019-12-25T03:43:44.044Z", "altCount": 3},
  "Ain": {"regionNumber": 13, "blockCount": 90667, "lastOnline": "2019-12-25T03:06:37.288Z", "altCount": 0},
  "Breithan": {"regionNumber": 117, "blockCount": 1819744, "lastOnline": "2019-12-25T04:07:00.822Z", "altCount": 1},
  "DieloTai": {"regionNumber": 21, "blockCount": 260944, "lastOnline": "2019-12-25T02:01:05.029Z", "altCount": 0},
  "ufocrossing": {"regionNumber": 149, "blockCount": 2247853, "lastOnline": "2019-12-25T03:19:08.586Z", "altCount": 4},
  "Jordanl666": {"regionNumber": 124, "blockCount": 1872313, "lastOnline": "2019-12-24T17:12:14.112Z", "altCount": 4},
  "leijurv": {"regionNumber": 58, "blockCount": 633042, "lastOnline": "2019-12-25T00:51:17.731Z", "altCount": 0},
  "c0nn3r": {"regionNumber": 334, "blockCount": 5247238, "lastOnline": "2019-12-25T04:08:53.204Z", "altCount": 9},
  "l_amp": {"regionNumber": 109, "blockCount": 1656692, "lastOnline": "2019-12-22T09:19:52.042Z", "altCount": 2},
  "Giganox": {"regionNumber": 88, "blockCount": 1314398, "lastOnline": "2019-12-25T03:24:55.094Z", "altCount": 1},
  "BrotherMusic": {"regionNumber": 4, "blockCount": 40528, "lastOnline": "2019-12-24T12:24:33.384Z", "altCount": 0},
  "BoomerangVillage": {"regionNumber": 82, "blockCount": 1276345, "lastOnline": "2019-12-25T02:46:07.745Z", "altCount": 1},
  "_Henry_": {"regionNumber": 7, "blockCount": 92198, "lastOnline": "2019-12-25T00:01:58.755Z", "altCount": 0},
  "Negative_Entropy": {"regionNumber": 41, "blockCount": 727969, "lastOnline": "2019-12-25T03:38:18.210Z", "altCount": 0},
  "Nekramite": {"regionNumber": 74, "blockCount": 1148707, "lastOnline": "2019-12-24T12:05:11.063Z", "altCount": 3},
  "HermeticLock": {"regionNumber": 27, "blockCount": 309330, "lastOnline": "2019-12-24T08:10:29.741Z", "altCount": 0},
  "0x22": {"regionNumber": 207, "blockCount": 3096209, "lastOnline": "2019-12-25T04:57:59.348Z", "altCount": 5},
  "Casparov": {"regionNumber": 43, "blockCount": 557529, "lastOnline": "2019-12-25T04:15:24.479Z", "altCount": 0},
  "WarLordN1k": {"regionNumber": 41, "blockCount": 491410, "lastOnline": "2019-12-22T03:26:37.605Z", "altCount": 2},
  "Hanscor": {"regionNumber": 23, "blockCount": 278631, "lastOnline": "2019-12-20T23:50:35.363Z", "altCount": 2},
  "Todarac": {"regionNumber": 42, "blockCount": 574093, "lastOnline": "2019-12-23T07:42:45.100Z", "altCount": 0},
  "24_terminator_80": {"regionNumber": 1, "blockCount": 1, "lastOnline": "2019-12-22T09:47:46.306Z", "altCount": 0}
};

function buildBarChart(canvasId, labels, dataValues) {
  const ctx = document.getElementById(canvasId).getContext("2d");
  if (charts[canvasId]) {
    charts[canvasId].destroy();
  }

  charts[canvasId] = new Chart(ctx, {
    type: "bar",
    responsive: true,
    data: {
      labels: labels,
      datasets: [
        {
          label: "Blocks Placed",
          backgroundColor: "#3498db",
          data: dataValues
        }
      ]
    },
    options: {
      legend: {
        display: true,
        position: "bottom",
        labels: { usePointStyle: true }
      },
      scales: {
        xAxes: [
          {
            gridLines: { color: "rgba(0, 0, 0, 0)" },
            ticks: { maxRotation: 90 }
          }
        ],
        yAxes: [
          {
            ticks: { beginAtZero: true }
          }
        ]
      }
    }
  });
}

function renderLeaderboardTable(lbData) {
  const players = [];
  for (const name in lbData) {
    if (!name) continue;
    const entry = lbData[name];
    const sections = entry.sectionCount !== undefined ? entry.sectionCount : entry.regionNumber;
    const isOnline = entry.lastOnline ? moment().diff(moment(entry.lastOnline), "hours") < 2 : false;

    players.push({
      name: name,
      sectionCount: sections || 0,
      blockCount: entry.blockCount || 0,
      altCount: entry.altCount || 0,
      online: isOnline
    });
  }

  players.sort((a, b) => Number(b.blockCount) - Number(a.blockCount));

  let totalBlocks = 0;
  let totalRegions = 0;
  let totalAccs = 0;

  const tbody = document.getElementById("leaderboardBody");
  tbody.innerHTML = "";

  players.forEach((p, idx) => {
    totalBlocks += p.blockCount;
    totalRegions += p.sectionCount;
    totalAccs += p.altCount + 1;

    const tr = document.createElement("tr");
    const onlineBadge = p.online ? `<img alt="online" height="20" src="${GREEN_SPHERE_URL}">` : "";

    tr.innerHTML = `
      <th class="lb-col">${idx + 1}.)</th>
      <th class="lb-col">${p.name} ${onlineBadge}</th>
      <th class="lb-col">${p.altCount + 1}</th>
      <th class="lb-col">${p.sectionCount}</th>
      <th class="lb-col">${p.blockCount}</th>
    `;
    tbody.appendChild(tr);
  });

  const totalTr = document.createElement("tr");
  totalTr.innerHTML = `
    <th class="lb-col"><b>TOTAL</b></th>
    <th class="lb-col">All SpawnMasons</th>
    <th class="lb-col">${totalAccs}</th>
    <th class="lb-col"><b>${totalRegions} / 1901</b></th>
    <th class="lb-col"><b>${totalBlocks} / 28154762</b></th>
  `;
  tbody.appendChild(totalTr);

  const percent = (totalRegions / 1901) * 100;
  document.getElementById("progressPath").style.strokeDasharray = `${percent}px, 100px`;

  document.getElementById("onlineStatus").innerHTML = `<img alt="online" height="20" src="${GREEN_SPHERE_URL}"> 0 Players Online`;

  if (totalBlocks > 0) {
    const startMs = new Date("2019-12-17T02:11:26Z").getTime();
    const endMs = new Date("2019-12-25T04:57:59.348Z").getTime();
    const durationMs = endMs - startMs;

    const completedDate = new Date(durationMs * (28154762 / totalBlocks - 1) + endMs);
    document.getElementById("completedTime").textContent = `Completed ${completedDate.toString()}`;

    const avgBps = Math.round((100 * totalBlocks) / (durationMs / 1000)) / 100;
    document.getElementById("averageSpeed").textContent =
      `Have averaged ${avgBps} blocks placed per second, continuously, since starting Dec. 16th, 2019.`;
  }

  buildBarChart(
    "chart1",
    players.map((p) => p.name),
    players.map((p) => p.blockCount)
  );
}

function updateDailyChart(dateObj) {
  const targetDay = moment(dateObj).format("MM-DD-YYYY");
  const dailyMap = {};

  allRegions
    .filter((r) => r.history && r.history[0] && moment(r.history[0].timestamp).format("MM-DD-YYYY") === targetDay)
    .forEach((r) => {
      dailyMap[r.playerName] = (dailyMap[r.playerName] || 0) + r.blockCount;
    });

  const dailyPlayers = Object.keys(dailyMap).map((name) => ({
    playerName: name,
    blockCount: dailyMap[name]
  }));

  document.getElementById("dailyChartTitle").textContent =
    `Daily Most Blocks Placed: ${moment(dateObj).format("MMM DD, YYYY")}`;

  if (dailyPlayers.length > 0) {
    const winner = dailyPlayers.reduce((max, p) => (p.blockCount > max.blockCount ? p : max), dailyPlayers[0]);
    document.getElementById("dailyWinnerText").textContent = `Daily Winner: ${winner.playerName}`;
    buildBarChart(
      "chart2",
      dailyPlayers.map((p) => p.playerName),
      dailyPlayers.map((p) => p.blockCount)
    );
  } else {
    document.getElementById("dailyWinnerText").textContent = "No Data this date";
    buildBarChart("chart2", [], []);
  }
}

function renderTimeCharts(regions) {
  const perDay = {};
  const perHour = {};

  regions.forEach((r) => {
    if (r.currentStatus === "DONE" && r.history && r.history[0]) {
      const ts = r.history[0].timestamp;
      const dayKey = moment(ts).format("MMM DD, YYYY");
      const hourKey = moment(ts).format("MM/DD HH:");

      perDay[dayKey] = (perDay[dayKey] || 0) + r.blockCount;
      perHour[hourKey] = (perHour[hourKey] || 0) + r.blockCount;
    }
  });

  const sortedDays = Object.keys(perDay)
    .map((d) => ({ date: d, count: perDay[d] }))
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  buildBarChart(
    "chart3",
    sortedDays.map((d) => d.date),
    sortedDays.map((d) => d.count)
  );

  const sortedHours = Object.keys(perHour)
    .map((h) => ({ date: h, count: perHour[h] }))
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  buildBarChart(
    "chart4",
    sortedHours.map((h) => h.date),
    sortedHours.map((h) => h.count)
  );
}

document.getElementById("btnPrevDay").addEventListener("click", () => {
  currentDailyDate = moment(currentDailyDate).subtract(1, "days");
  updateDailyChart(currentDailyDate);
});

document.getElementById("btnNextDay").addEventListener("click", () => {
  currentDailyDate = moment(currentDailyDate).add(1, "days");
  updateDailyChart(currentDailyDate);
});

renderLeaderboardTable(leaderboardData);

fetch("data/regions.json")
  .then((res) => res.json())
  .then((data) => {
    allRegions = data;
    updateDailyChart(currentDailyDate);
    renderTimeCharts(allRegions);
  })
  .catch((err) => console.error("Błąd ładowania regions.json (odpal przez http://localhost):", err));