
const games = [
{
name:"Dixit",
emoji:"🖼️",
cat:"Ambiance",
desc:"Un jeu d'imagination avec de magnifiques illustrations.",
players:"3 à 6",
time:"30 min",
age:"8 ans"
},
{
name:"Catan",
emoji:"🏝️",
cat:"Stratégie",
desc:"Construis des colonies, récolte des ressources et échange.",
players:"3 à 4",
time:"75 min",
age:"10 ans"
},
{
name:"Skyjo",
emoji:"🃏",
cat:"Famille",
desc:"Essaie de terminer avec le moins de points possible.",
players:"2 à 8",
time:"30 min",
age:"8 ans"
},
{
name:"Pandemic",
emoji:"🌍",
cat:"Coopératif",
desc:"Travaillez ensemble pour trouver les remèdes.",
players:"2 à 4",
time:"45 min",
age:"8 ans"
},
{
name:"Dobble",
emoji:"👀",
cat:"Ambiance",
desc:"Trouve le symbole identique avant les autres.",
players:"2 à 8",
time:"15 min",
age:"6 ans"
},
{
name:"Azul",
emoji:"🟦",
cat:"Stratégie",
desc:"Crée des motifs en plaçant des tuiles colorées.",
players:"2 à 4",
time:"40 min",
age:"8 ans"
},
{
name:"7 Wonders",
emoji:"🏛️",
cat:"Stratégie",
desc:"Développe une civilisation au fil des âges.",
players:"2 à 7",
time:"30 min",
age:"10 ans"
},
{
name:"Time's Up!",
emoji:"⏱️",
cat:"Ambiance",
desc:"Fais deviner des personnages à ton équipe.",
players:"4+",
time:"40 min",
age:"12 ans"
},
{
name:"Carcassonne",
emoji:"🏰",
cat:"Stratégie",
desc:"Construis un paysage médiéval avec des tuiles.",
players:"2 à 5",
time:"35 min",
age:"7 ans"
},
{
name:"Codenames",
emoji:"🕵️",
cat:"Ambiance",
desc:"Trouve les mots de ton équipe grâce aux indices.",
players:"4+",
time:"15 min",
age:"14 ans"
},
{
name:"The Mind",
emoji:"🧠",
cat:"Coopératif",
desc:"Synchronisez vos cartes sans communiquer directement.",
players:"2 à 4",
time:"20 min",
age:"8 ans"
},
{
name:"Les Aventuriers du Rail",
emoji:"🚂",
cat:"Famille",
desc:"Construis des lignes de chemin de fer entre les villes.",
players:"2 à 5",
time:"45 min",
age:"8 ans"
}
];

let category = "Tous";

const container = document.getElementById("games");
const search = document.getElementById("search");

function displayGames() {
  const query = search.value.toLowerCase();

  const filtered = games.filter(game => {
    return (
      (category === "Tous" || game.cat === category) &&
      (game.name.toLowerCase().includes(query) ||
       game.cat.toLowerCase().includes(query) ||
       game.desc.toLowerCase().includes(query))
    );
  });

  container.innerHTML = "";

  document.getElementById("count").textContent =
    filtered.length + " jeu(x) trouvé(s)";

  filtered.forEach(game => {
    const card = document.createElement("article");
    card.className = "card";

    card.innerHTML = `
      <div class="emoji">${game.emoji}</div>
      <h3>${game.name}</h3>
      <p>${game.desc}</p>
      <p>👥 ${game.players}</p>
      <p>⏱️ ${game.time}</p>
      <p>🎂 ${game.age}</p>
      <small>${game.cat}</small>
    `;

    container.appendChild(card);
  });
}

function filterGames(cat) {
  category = cat;

  document.querySelectorAll(".filters button")
    .forEach(button => button.classList.remove("active"));

  const selected = [...document.querySelectorAll(".filters button")]
    .find(button => button.textContent === cat);

  if (selected) selected.classList.add("active");

  displayGames();
}

search.addEventListener("input", displayGames);

displayGames();
