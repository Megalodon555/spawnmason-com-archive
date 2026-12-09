const rawCsvData = `Negative_Entropy,2,2,0,1,-2,0,0,2,-1,-1,-2,0,1,-2,0,1,1,0,2,0,1,0,-2,-1,1,-2,2,-2,-2,-2,2,-1,2,2,-2,2,-2,-2,,,,,,,,,,,,,,,,,,,,,,,,,,,
Clover,1,2,-1,0.5,-2,1,2,2,-1,0,0,-1,-1,-2,0,1,-1,-1,2,1,1.5,0.5,2,-1.5,0,-2,0,-2,-2,-2,-2,2,2,1.5,-2,0,-2,2,2,-1.5,0,2,2,2,-2,-2,-2,-2,-2,-2,-2,-2,-1,0,0,2,0,-2,2,2,-2,-1,1,2,0
Donald,1.75,1.75,-2,2,-2,1,2,0.5,-1,0,-1,-2,2,1,-1.5,2,,-1.5,2,,2,-0.5,2,0.5,,,,,,-2,,1.5,,2,,,-2,,2,,,,,,,0,2,-1,-2,2,2,,,,,,,,2,,2,,,,
Mothra,-1,1,1,-2,-2,2,-2,-1,-1,-2,-2,0,2,0,2,2,-2,1,1,2,2,0,-2,2,-1,2,,-2,1,1,2,0,2,-1,-2,1,-2,-2,2,1,-2,0,-2,2,-2,0,0,2,2,2,2,-2,0,-2,-1,2,2,2,2,2,2,-1,0,2,-2
Breithan,-1,2,0,2,-2,2,2,2,0,-1,-1,-2,-2,-1,0,2,,,,,,,,,,,,,,,,,,,,,-2,,,,,,,,,,,,,,,,,,,,,,,,,,,,
sakuya,-2,-1,0,0,2,2,-2,-2,-2,-1,-2,-2,2,2,2,2,-2,2,2,-2,-1,-1,-2,0,0,2,2,-2,2,-2,2,2,,-2,-2,2,-2,-2,2,-1.85,2,-2,-1,2,2,0,-2,-2,2,-2,2,0,-1,-1,0,0,0,-1,-1,2,2,2,-2,2,-2
Mr Pint,1.5,1.5,2,2,-2,0,2,2,-1,1,0,-2,-2,-1,0,2,,,,,,,,,,,,,,,,,,,,,-2,,,,,,,,,,,,,,,,,,,,,,,,,,,,
leijurv,1,2,2,2,0,-2,0,0.5,-2,-2,-1,2,2,0,2,2,2,2,2,2,1.5,2,-2,2,2,2,-2,-2,2,-2,-2,2,2,0,,,-2,-2,2,-2,2,2,,2,2,0,-2,,,,,1,,,,2,,-2,2,2,2,-2,-2,0,
BottlecapBrony,-1,2,1,2,-2,-2,-2,1.5,0,2,1,-2,0,-2,0,-2,2,0,2,-2,-2,2,0,-2,2,1,1,-2,-1,-1,0,2,2,0,0,0,-2,,,,,,,,,,,,,,-2,,,,,,,,,,,,,,
Hari,1,1,1,1,-2,2,2,2,0,2,1,-2,-1,-2,0,0,-2,2,2,2,1,0,-2,-2,,-2,0,0,0,1,2,2,2,1,2,2,-2,,,,,,,,,,,,,,,,,,,,,,,,,,,,
HermeticLock,1,1.9,1,2,-1.5,-2,0.5,1,-1,-2,2,-2,2,-2,2,2,2,2,1,-2,-0.5,2,1,2,2,2,2,2,1.5,0.5,-2,2,2,-1,1,-2,-1.7,-2,2,2,,0,-2,-2,2,-2,2,2,0,-2,2,0,1,2,-2,2,0,2,-1,2,2,2,-2,1,-2
l_amp,0,1,0,2,-2,2,0,1,-2,-1,2,-2,2,-2,2,2,-2,1,0,-2,-1,2,-2,-2,2,-2,-2,-2,0,0.5,1,2,2,0,-2,-2,-2,2,2,2,-2,0,-2,2,-2,2,-2,2,2,2,2,-2,2,2,0,2,0,-2,0,2,2,2,2,,2
BoomerangVillage,-2,1,-2,1,-2,-2,2,2,-1,-2,-2,-2,-2,-2,0,-2,0,2,2,2,2,0,-1,-2,,2,0,-2,-1,2,2,2,2,0,-2,-2,2,-2,,,,,,,,,,,,,,,,,,,,,,,,,,,
DieloTai,1.5,1.5,-1,2,-2,0,1,1,-1,-2,0,-2,-2,0,-1,2,,,,,,,,,,,,,,,,,,,,,-2,,,,,,,,,,,,,,,,,,,,,,,,,,,,
0x22,0,0,2,2,-2,-2,0,-1.5,-2,2,-2,1,2,2,2,2,2,0,1.5,2,-1,2,-2,0,2,0,2,-2,,-2,2,-1,1,-1,,,-2,,,,,,,,,,,,,,,,,,,,,,,,,,,,
Babbaj,0,0,2,2,-2,0,0,-2,-2,-2,2,-2,2,-2,2,-1,2,-1,2,2,-1,2,-2,0,,2,2,-1,0,-2,2,-1,1,-1,1,2,-2,,,,,,,,,,,,,,,,,,,,,,,,,,,,
Todarac,-2,0,-1,2,0,2,0,2,-1,-2,0,-2,-2,-1,2,2,1,2,2,-2,0,-3,-2,-2,2,2,2,-2,0,2,-1,0,1,1,0.25,2,-2,-2,2,1,2,2,-2,2,-2,2,-2,-2,2,-2,1,-2,-2,2,-2,2,1,-2,0,2,2,2,1,2,-2
NickHasCancer,0,-1,-1,-1,1,2,-1,2,-1,-2,1,-2,-2,-2,2,2,1,2,1,-2,0.5,-1,0.5,-2,-1,2,1,1,2,2,2,2,,,,,-2,,,,,,,,,,,,,,,,,,,,,,,,,,,,
PepsiBoy,-2,-1,2,2,-2,2,-1,-2,-2,-1,-2,-2,-1,1,2,-2,2,1,0,2,-2,2,-2,-2,-1,2,2,2,0,-2,2,-2,-2,-1,0.5,1,-2,2,1,2,-2,-2,-2,2,-2,0,-2,2,2,-1,2,-2,-2,-1,0,0,-2,-2,-2,-2,2,2,1,-2,-2
TheDark_Emperor,0,-2,2,-2,-2,0,-1,0,-1,0,0,-2,-2,2,-2,-2,2,2,0,2,-2,,,,,,,,,,,,,,2,,-2,,,,,,,,,,,,2,,,,,,,,,,,,,,,,
Wailn,1,2,1,2,-2,0,2,2,-1,-2,-1,-2,-2,-2,0,2,-1,0,0,2,2,0,-2,-2,2,-2,0,-2,-1,-1,2,-2,2,1,0,,-2,,,,,,,,,,,,,,,,,,,,,,,,,,,,
Biggus,0,0,0,2,-2,-2,0,0,-1,-1,-2,-2,-2,2,-2,-2,0,2,-1,2,2,-2,-2,-2,,-2,0,-2,-2,1.5,2,2,2,2,2,,-2,,,,,,,,,,,,,,,,,,,,,,,,,,,,
Nick's Tulpa,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,,-2,,,,,,,,,,,,,,,,,,,,,,,,,,,,
Jordanl666,2,1,0,2,0,-2,0,1,-2,-2,0,-2,-1,1,1,0,0,2,2,0,,2,-2,-2,,,,1,-1,2,2,0,1,2,1,2,-2,,,,,,,,,,,,,,,,,,,,,,,,,,,,
popbob,-1,0,2,1.995,-1.995,-2,-2,-2,-2,-2,-1.5,-2,2,1.75,0.005,1,2,-1.5,2,-2,2,2,0,0.005,-2,2,-2,2,-2,0.5,2,2,-2,-2,0,2,-2,2,2,2,2,0,-2,-2,-2,-2,-2,2,-1,2,1.5,-2,-2,-2,-2,-2,0,2,2,2,2,-2,-0.5,2,-2
jared2013,-2,-2,2,-2,2,2,-2,-2,-1,2,,,,,,2,2,,,,,,,,-2,,,,,,,,,,,,-2,,-2,,,,,,,,,,,,,,,,,,,,,,,,,,
DocSmurf,-1,1,2,-1,,-2,,,,,,,,,,2,,,,,,,,,,,,,,,,,,,,,-2,,,,,,,,,,,,,,,,,,,,,,,,,,,,
ufocrossing,1,-1,0,-2,,2,,,,,,0,,,,2,,,,,,,,,,,,,,,,,,,,,-2,,,,,,,,,,,,,,,,,,,,,,,,,,,,
Nordic93,-2,-1,2,-2,,,,,,-2,,,-2,,,2,,,,,,,,,,,,,,,,,,,,,-2,2,2,,,,,,,,,,,,,,,,,,,,,,,,,,
SalC1,2,-1,-1,,,,,,,,,,,,,2,,,,,,,,,,,,,,,,,,,,,-2,,,,,,,,,,,,,,,,,,,,,,,,,,,,
EntropyAnnDroid,1,0,1,,,,,,,-2,,,,,,2,,,,,,,,,,,,,,,,,,,,,-2,,,,,,,,,,,,,,,,,,,,,,,,,,,,
Hanscor,-1,0,0,,,,,,,,,,,,,2,,,,,,,,,,,,,,,,,,,,,-2,,,,,,,,,,,,,,,,,,,,,,,,,,,,
House,2,-2,2,,,,,,,,,,,,,2,,,,,,,,,,,,,,,,,,,,,-2,,,,,,,,,,,,,,,,,,,,,,,,,,,,
Terbin,0,2,-1,,,,,,,-2,,,,,,2,,,,,,,,,,,,,,,,,,,,,-2,,,,,,,,,,,,,,,,,,,,,,,,,,,,
Scribblefoxx,-2,2,0,,,,,,,,,,,,,2,,,,,,,,,,,,,,,,,,,,,-2,,,,,2,,,,,,,-2,,,,,,,-2,,,,,,,,,
Nekramite,1,1,1,2,,,1,1.5,-1,1,,-2,-2,-1,2,2,-1,0,2,,0.5,-0.5,-2,-2,,,-1,-2,-1.5,-2,2,-2,-1,1,0,2,-2,,,,,,,,,,,,,,,2,,,,,,,,,,,,,`;

const categories = [
  "Lawful +, Chaotic -", "Good +, Evil -", "Autistic +, Neurotypical -", "Heterosexual +, Homosexual -",
  "Trans +, Cis -", "Pro-Tulpa +, Anti-Tulpa -", "Wholesome +, Edgy -", "Builder +, Griefer -",
  "Vanilla +, Cheater -", "Squeaker +, Boomer -", "Thirsty +, Intellectual -", "Dvorak +, Qwerty -",
  "Coder +, Retard -", "PvPer +, Pacifist -", "Pepsi +, Coke -", "Transphilic +, Transphobic -",
  "Relevant +, Irrelevant -", "Voice Chat +, Text -", "Reddit +, Instagram -", "Palestine +, Israel -",
  "Liberal +, Conservative -", "No Anime +, Anime -", "Left handed +, Right handed -",
  "Unix (GNU/Linux / BSD/Mac) +, Windows -", "Dress left +, Dress right -", "American +, Unlucky -",
  "Team Vet +, Team Rusher -", "Been in Voco +, Never in Voco -", "Investor +, Wage Slave -",
  "Drug User +, Boring -", "T-shirts +, Collared Shirts -", "Cats +, Dogs -", "Prio +, Non Prio -",
  "Sincere +, Ironic -", "Wide +, Thin -", "Wallet front pocket +, Wallet back pocket -",
  "Boomerang + , Not Boomerang - ", "Slave labor +, Bot labor -", "Cute +, Uncute -",
  "Top +, Bottom -", "Cut +, Uncut -", "Vines +, Ladder -", "Tits +, Ass -",
  "Breastfed +, Immunocompromised -", "Born by C-section +, Turbochad -", "Beer +, Wine -",
  "Iphone +, Android -", "Paint +, Photoshop -", "Pro Bully +, Anti Bully -", "Spaces +, Tabs -",
  "Rational human being +, Brony -", "Estonian heritage +, Subhuman -", "Hot +, Cold -",
  "Optimistic +, Pessimistic -", "Bong +, Pipe -", "At covid 2147 +, whiny bitch -",
  "Watches SalC1 +, Watches Fit -", "Pee standing up +, Pee sitting down -", "Atheist +, Stupid -",
  "Pro Trans Alaska Pipeline +, Anti Trans Alaska Pipeline -", "North Hemisphere +, South Hemisphere -",
  "Capitalism +, Communism -", "Beef +, Chicken -", "Top Ramen +, Hot Pockets -", "Black +, White -"
];

const players = {};
rawCsvData.split("\n").forEach((line) => {
  const parts = line.split(",");
  const name = parts.shift();
  players[name] = parts.map((val) => parseFloat(val, 10));
});

const selectOne = document.getElementById("selectOne");
const selectTwo = document.getElementById("selectTwo");

categories.forEach((cat) => {
  const opt1 = document.createElement("option");
  opt1.value = cat;
  opt1.textContent = cat;
  selectOne.appendChild(opt1);

  const opt2 = document.createElement("option");
  opt2.value = cat;
  opt2.textContent = cat;
  selectTwo.appendChild(opt2);
});

selectOne.value = categories[0];
selectTwo.value = categories[1];

function getNumberValue(val, isY, height, width) {
  return isY ? (val + 3) * (height / 6) : (val + 3) * (width / 6);
}

function updateGraph() {
  const catOne = selectOne.value;
  const catTwo = selectTwo.value;

  document.getElementById("titleOne").textContent = catOne;
  document.getElementById("titleTwo").textContent = catTwo;
  document.getElementById("legendX").textContent = catOne;
  document.getElementById("legendY").textContent = catTwo;
  document.getElementById("sameCategoryWarn").style.display = catOne === catTwo ? "block" : "none";

  const plotted = [];
  const dpr = window.devicePixelRatio || 1;
  const canvas = document.getElementById("alignment");
  const ctx = canvas.getContext("2d");

  canvas.setAttribute("height", canvas.clientHeight * dpr);
  canvas.setAttribute("width", canvas.clientWidth * dpr);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const w = canvas.clientWidth * dpr;
  const h = canvas.clientHeight * dpr;

  [0, w - 1.5, w / 2, w / 1.5, w / 1.2, w / 3, w / 6].forEach((xPos) => {
    ctx.beginPath();
    ctx.strokeStyle = "black";
    ctx.lineWidth = 1;
    ctx.moveTo(xPos, 0);
    ctx.lineTo(xPos, w);
    ctx.stroke();
  });

  [h - 1, 0, h / 2, h / 1.2, h / 1.5, h / 3, canvas.height / 6].forEach((yPos) => {
    ctx.beginPath();
    ctx.strokeStyle = "black";
    ctx.lineWidth = 1;
    ctx.moveTo(0, yPos);
    ctx.lineTo(w, yPos);
    ctx.stroke();
  });

  const idxOne = categories.indexOf(catOne);
  const idxTwo = categories.indexOf(catTwo);

  if (idxOne === -1 || idxTwo === -1) return;

  for (const playerName in players) {
    const rawX = players[playerName][idxOne];
    const rawY = players[playerName][idxTwo];

    if (!isNaN(rawX) && !isNaN(rawY)) {
      const px = w - getNumberValue(rawX, false, h, w);
      const py = h - getNumberValue(rawY, true, h, w);

      let overlapCount = 0;
      plotted.forEach((p) => {
        if (p.x === px && p.z === py) overlapCount++;
      });

      ctx.font = `${10 * dpr}px sans-serif`;
      if (overlapCount > 0) {
        ctx.fillText(playerName, px + 10, py - 13 * dpr * overlapCount);
      } else {
        ctx.fillText(playerName, px + 10, py - 5);
        ctx.beginPath();
        ctx.arc(px, py, 10, 0, 2 * Math.PI);
        ctx.fill();
      }

      plotted.push({ name: playerName, x: px, z: py });
    }
  }
}

selectOne.addEventListener("change", updateGraph);
selectTwo.addEventListener("change", updateGraph);
window.addEventListener("resize", updateGraph);
updateGraph();