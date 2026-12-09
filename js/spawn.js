const canvas = document.getElementById("logoCanvas");
const ctx = canvas.getContext("2d");

let lowestX = 0;
let lowestZ = 0;
let normalizedRegions = [];

function initRegions(regionsData) {
  lowestX = 0;
  lowestZ = 0;
  normalizedRegions = regionsData.map((r) => ({ ...r }));

  normalizedRegions.forEach((r) => {
    if (r.x < lowestX && r.z < lowestZ) {
      lowestX = r.x;
      lowestZ = r.z;
    }
  });

  normalizedRegions.forEach((r) => {
    r.x += 5.62 * Math.abs(lowestX);
    r.z += 1.85 * Math.abs(lowestZ);
  });
}

function drawCanvas() {
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;

  ctx.lineWidth = 1;

  normalizedRegions.forEach((r) => {
    if (r.currentStatus === "PLACING") {
      ctx.strokeStyle = "blue";
      ctx.strokeRect(10 * r.x, 10 * r.z, 10, 10);
    } else if (r.currentStatus === "CLAIMED") {
      ctx.strokeStyle = "red";
      ctx.strokeRect(10 * r.x, 10 * r.z, 10, 10);
    } else if (r.currentStatus === "NOT_STARTED") {
      ctx.strokeStyle = "lightgray";
      ctx.strokeRect(10 * r.x, 10 * r.z, 10, 10);
    } else if (r.currentStatus === "DONE") {
      ctx.fillStyle = "black";
      ctx.fillRect(10 * r.x, 10 * r.z, 10, 10);
      ctx.strokeStyle = "lightgray";
      ctx.strokeRect(10 * r.x, 10 * r.z, 10, 10);
    }
  });

  ctx.beginPath();
  ctx.strokeStyle = "green";
  ctx.lineWidth = 3;
  ctx.moveTo(halfW, 0);
  ctx.lineTo(halfW, canvas.height);
  ctx.stroke();

  ctx.beginPath();
  ctx.strokeStyle = "red";
  ctx.lineWidth = 2;
  ctx.moveTo(0, halfH);
  ctx.lineTo(canvas.width, halfH);
  ctx.stroke();
}

function updateHoverUI(x, z, region) {
  document.getElementById("coordX").textContent = x;
  document.getElementById("coordZ").textContent = z;
  document.getElementById("regStatus").textContent = region.currentStatus || "";

  let playerText = region.playerName || "";
  if (region.altNumber) {
    playerText += ` - Alt: ${region.altNumber}`;
  }
  document.getElementById("regPlayer").textContent = playerText;

  document.getElementById("regId").textContent =
    region.x !== undefined
      ? `${Math.floor(region.x)}, ${Math.floor(region.z)}`
      : "";

  document.getElementById("regTime").textContent =
    region.history && region.history[0]
      ? moment(region.history[0].timestamp).fromNow()
      : "";
}

canvas.onmousemove = function (e) {
  const rect = this.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;

  const mouseX = (e.clientX - rect.left) * scaleX;
  const mouseY = (e.clientY - rect.top) * scaleY;

  const gameX = Math.floor(14.4 * (mouseX - canvas.width / 2));
  const gameZ = Math.floor(14.4 * (mouseY - canvas.height / 2));

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawCanvas();

  let matchedRegion = {};
  normalizedRegions.forEach((r) => {
    const rx = r.x * 10;
    const rz = r.z * 10;
    if (mouseX >= rx && mouseX < rx + 10 && mouseY >= rz && mouseY < rz + 10) {
      matchedRegion = r;
      ctx.fillStyle = "red";
      ctx.fillRect(rx, rz, 10, 10);
    }
  });

  updateHoverUI(gameX, gameZ, matchedRegion);
};

fetch("data/regions.json")
  .then((res) => res.json())
  .then((data) => {
    initRegions(data);
    drawCanvas();
  })
  .catch((err) => console.error("Błąd ładowania regions.json:", err));