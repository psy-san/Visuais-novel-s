const container = document.getElementById("container");

const cores = [
 "#ff0000","#ff7f00","#ffff00","#7fff00","#00ff00",
 "#00ff7f","#00ffff","#007fff","#0000ff","#7f00ff",
 "#ff00ff","#ff007f","#ff4d4d","#4dff4d","#4d4dff",
 "#ffd700","#00ced1","#ff69b4","#8a2be2","#00fa9a"
];

// LISTA DE PERSONAGENS (editável)
const personagens = [

 // 🎭 THE FREAK CIRCUS
 {nome:"Pierrot", jogo:"The Freak Circus"},
 {nome:"Harlequin", jogo:"The Freak Circus"},
 {nome:"Jester", jogo:"The Freak Circus"},
 {nome:"Doctor", jogo:"The Freak Circus"},
 {nome:"Ticket Man", jogo:"The Freak Circus"},
 {nome:"Columbina", jogo:"The Freak Circus"},

 // 🎭 KINGDOM OF MARIONETTES (placeholder até você editar)
 {nome:"Jestyn", jogo:"Kingdom of Marionettes"},
 {nome:"The King", jogo:"Kingdom of Marionettes"},
 {nome:"The Puppet", jogo:"Kingdom of Marionettes"},
 {nome:"Guard", jogo:"Kingdom of Marionettes"},
 {nome:"Doll 1", jogo:"Kingdom of Marionettes"},
 {nome:"Doll 2", jogo:"Kingdom of Marionettes"},
 {nome:"Doll 3", jogo:"Kingdom of Marionettes"},

 // 🎭 OUTROS JOGOS
 {nome:"Jester (Trapped)", jogo:"Trapped with Jester"},
 {nome:"Cashier", jogo:"Don't Eat the Cashier"},
 {nome:"Customer", jogo:"Don't Eat the Cashier"},
 {nome:"Slugaman", jogo:"Chromodoris Willani"},
 {nome:"Obsessive User", jogo:"Online Obsession"},
 {nome:"Victim", jogo:"Dead Plate"},
 {nome:"Painter", jogo:"Bloody Painter Dating Sim"}
];

// CRIAÇÃO DOS CARDS
personagens.forEach((p, i) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.style.setProperty("--aura", cores[i]);

    card.innerHTML = `
        <img src="https://via.placeholder.com/200x150">
        <h2>${p.nome}</h2>
        <p>${p.jogo}</p>
    `;

    container.appendChild(card);
});