const player1 = {
    nome: "Mario",
    velocidade: 4,
    manobrabilidade: 3,
    poder: 3,
    pontos: 0,
};

const player2 = {
    nome: "Peach",
    velocidade: 3,
    manobrabilidade: 4,
    poder: 2,
    pontos: 0,
};

const player3 = {
    nome: "Yoshi",
    velocidade: 2,
    manobrabilidade: 4,
    poder: 3,
    pontos: 0,
};

const player4 = {
    nome: "Bowser",
    velocidade: 5,
    manobrabilidade: 2,
    poder: 5,
    pontos: 0,
};

const player5 = {
    nome: "Luigi",
    velocidade: 3,
    manobrabilidade: 4,
    poder: 4,
    pontos: 0,
};

const player6 = {
    nome: "Donkey Kong",
    velocidade: 2,
    manobrabilidade: 2,
    poder: 5,
    pontos: 0,
};

const allPlayers = [player1, player2, player3, player4, player5, player6];

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function askQuestion(question) {
    return new Promise((resolve) => {
        rl.question(question, (answer) => {
            resolve(answer);
        });
    });
}

async function selectCharacters() {
    console.log("\n🎮 SELEÇÃO DE PERSONAGENS 🎮\n");
    console.log("Selecione seu player:");
    
    allPlayers.forEach((player, index) => {
        console.log(`${player.nome} - ${index + 1}`);
    });

    let player1Selected = null;
    let player2Selected = null;

    while (!player1Selected) {
        const choice1 = await askQuestion("\nJogador 1, escolha seu personagem (1-6): ");
        const index1 = parseInt(choice1) - 1;
        
        if (index1 >= 0 && index1 < allPlayers.length) {
            player1Selected = { ...allPlayers[index1], pontos: 0 };
            console.log(`Jogador 1 selecionou: ${player1Selected.nome}`);
        } else {
            console.log("❌ Opção inválida! Tente novamente.");
        }
    }

    while (!player2Selected || player2Selected.nome === player1Selected.nome) {
        const choice2 = await askQuestion("\nJogador 2, escolha seu personagem (1-6): ");
        const index2 = parseInt(choice2) - 1;
        
        if (index2 >= 0 && index2 < allPlayers.length) {
            if (allPlayers[index2].nome === player1Selected.nome) {
                console.log("❌ Este personagem já foi escolhido! Escolha outro.");
            } else {
                player2Selected = { ...allPlayers[index2], pontos: 0 };
                console.log(`Jogador 2 selecionou: ${player2Selected.nome}`);
            }
        } else {
            console.log("❌ Opção inválida! Tente novamente.");
        }
    }

    return [player1Selected, player2Selected];
}

async function rollDice() {
   return Math.floor(Math.random() * 6) + 1;
}

async function getRandomBlock() {
    let random = Math.random();
    let result;

    switch (true) {
        case random < 0.33:
            result = "RETA";
            break;
        case random < 0.66:
            result = "CURVA";
            break;
        default:
            result = "CONFRONTO";
            break;
    }

    return result;
}

async function logRollResult(characterName, block, diceResult, attribute) {
    console.log(`${characterName} 🎲 rolou um dado de ${block}: ${diceResult} + ${attribute} = ${diceResult + attribute}`);
 }

async function playRaceEngine(character1, character2) {
    for (let round = 1; round <= 5; round++) {
        console.log(`🔄 Rodada ${round}`);

    //sortear bloco
        let block = await getRandomBlock();
        console.log(`Bloco sorteado: ${block}`);

        //roll dice
        let diceRoll1 = await rollDice();
        let diceRoll2 = await rollDice();

        let totalTestSkill1 = 0;
        let totalTestSkill2 = 0;

        if (block === "RETA") {
            totalTestSkill1 = character1.velocidade + diceRoll1;
            totalTestSkill2 = character2.velocidade + diceRoll2;

        await logRollResult(character1.nome, "velocidade", diceRoll1, character1.velocidade);
        
        await logRollResult(character2.nome, "velocidade", diceRoll2, character2.velocidade);

    }

    if(block === "CURVA") {
        totalTestSkill1 = character1.manobrabilidade + diceRoll1;
        totalTestSkill2 = character2.manobrabilidade + diceRoll2;

        await logRollResult(character1.nome,
            "manobrabilidade", 
            diceRoll1,
            character1.manobrabilidade
        );
        
        await logRollResult(character2.nome,
            "manobrabilidade", 
            diceRoll2,
            character2.manobrabilidade
        );
    }

    if(block === "CONFRONTO") {
        let powerResult1 = diceRoll1 = character1.poder;
        let powerResult2 = diceRoll2 = character2.poder;

        console.log(`${character1.nome} confrontou ${character2.nome}!🥊`);

        await logRollResult(character1.nome,
            "poder", 
            diceRoll1,
            character1.poder
        );

        await logRollResult(character2.nome,
            "poder", 
            diceRoll2,
            character2.poder
        );

        if (powerResult1 > powerResult2 && character2.pontos > 0) {
            console.log(`${character1.nome} venceu o confronto! ${character2.nome} perde 1 ponto 🐢`);
            character2.pontos--;
            }
        if (powerResult2 > powerResult1 && character1.pontos > 0) { 
            console.log(`${character2.nome} venceu o confronto! ${character1.nome} perde 1 ponto 🐢`);
            character1.pontos --;
        }

        console.log(powerResult1 === powerResult2 ? "O confronto terminou empatado! Ninguém perde pontos." : "");
        
    }

        //verificar vencedor da rodada
        if (totalTestSkill1 > totalTestSkill2) {
            console.log(`${character1.nome} marcou um ponto!`);
            character1.pontos++;
        } else if (totalTestSkill2 > totalTestSkill1) {
            console.log(`${character2.nome} marcou um ponto!`);
            character2.pontos++;
        }

        console.log("----------------------------------------------");
    }
}

async function declarewinner(character1, character2) {
    console.log("Resultado final:");
    console.log(`${character1.nome}: ${character1.pontos} ponto(s)`);
    console.log(`${character2.nome}: ${character2.pontos} ponto(s)`);

    if (character1.pontos > character2.pontos) 
        console.log(`🏆 ${character1.nome} é o vencedor! Parabéns! 🏆`);
     else if (character2.pontos > character1.pontos) 
        console.log(`🏆 ${character2.nome} é o vencedor! Parabéns! 🏆`);
     else console.log(`🤝 A corrida terminou empatada!`);
    
}
(async function main() {
    const [selectedPlayer1, selectedPlayer2] = await selectCharacters();
    
    console.log(`\n🏁🚨 CORRIDA INICIADA:🚨🏁  ${selectedPlayer1.nome} vs ${selectedPlayer2.nome} \n`);

    await playRaceEngine(selectedPlayer1, selectedPlayer2);
    await declarewinner(selectedPlayer1, selectedPlayer2);
    
    rl.close();
})();