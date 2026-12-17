# TP6

## Objectif
Utiliser ethers.js avec un réseau local Hardhat pour générer des clés, envoyer une transaction, miner un bloc et calculer des frais.

## Préparation
```bash
npm install
npx hardhat node
```
Le deuxième terminal sert à lancer les fichiers.

## 1. cles.js
 générer un portefeuille aléatoire.


 le programme affiche la clé privée, la clé publique, l'adresse et la phrase.
**RESULTAT**
privée  0xcfad3a9062c3210d8d98fedecc6d5bf9d76f9e5a450ba1aafe5338526e45229b
publique 0x04a92705466b0cd492751f93b9eb3da288ee7a517a0a47d1a5f9dbc43b0bdbbe77a456b4d813610b3db265704f72c049261ba9ca70036479766af6feb94cfd519b
adresse  0xaBCB6738D20c3710ac5Ca14A18F79cDCbb2f34C4
phrase  flavor sniff awful clerk man merge sign obey grocery artefact loan dust


## 2. TP6.js
 envoyer 1.5 ETH d'Alice à Bob.

le programme affiche le bloc, le gaz utilisé (21000) et le solde de Bob (1.5).

**RESULTAT**
Bloc 1 Gaz 21000n
1.5
1


## 3. MINE.js
miner un bloc avec 2 transactions.


le programme affiche `2`, car les 2 transactions sont dans le même bloc.
**RESULTAT**
2


## 4. transaction.js
 calculer les frais de la transaction.

 frais = 21000 × (3 + 0.5) gwei = 73500 gwei = 0.0000735 ETH.

**RESULTAT**
Frais en wei : 73500000000000
Frais en gwei: 73500.0
Frais en ETH : 0.0000735 

************************************************************************************

## TP7 - Hardhat 3 (dossier TP7)

Ce TP met en place un projet **Hardhat 3** pour développer et tester des smart contracts Solidity en local.

### Contrats
- `Coffre.sol` : chaque utilisateur peut déposer de l'ETH puis retirer son propre solde. Le solde est mis à zéro avant l'envoi, ce qui protège contre la réentrance.
- `MonJeton.sol` : jeton ERC20 basé sur la bibliothèque OpenZeppelin.

### Tests
Le fichier `test/Coffre.js` (Mocha, Chai et ethers.js) vérifie qu'un dépôt peut être retiré et qu'un retrait sans solde est refusé.

### Lancer le projet
    cd TP7
    npm install
    npx hardhat build
    npx hardhat test
