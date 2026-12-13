# Compte rendu TP6

**Nom : Emna KORICHI**
**Classe : ING 4-SSIRFJ-D** 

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


