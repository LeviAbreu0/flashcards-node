const fs = require('fs');
let readline = require('readline-sync');

let globalDeck = JSON.parse(fs.readFileSync('./data/deckGlobal.json', 'utf8'));


//loop pro programa não desligar
while (globalDeck.length > 0) {

    //pros indices do flashcard serem lidos
    const index = Math.floor(Math.random() * globalDeck.length);
    const card = globalDeck[index];
    
    let resposta = readline.question(`${card.frente} : `);
    
    // o trim arruma os espaços tipo " ferro" e a função lowercase deixa o texto escrito em minusculo pra comparar com o verso em minusculo
    if (resposta.trim().toLowerCase() === card.verso.toLowerCase()) {
        console.log(`You're right! ${card.frente} is ${card.verso}`); 
    } else {
        console.log(`you're wrong, correct: ${card.verso}`);
    }

    //remover o card anterior
    globalDeck.splice(index, 1);

}