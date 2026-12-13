import { parseUnits, formatEther, formatUnits } from "ethers";

// 1. Gas Used (relevé sur la page de la transaction)
const gasUsed = 21000n;

// 2. Base et Priority (« Gas Fees »), en gwei -> convertis en wei
const base = parseUnits("3", "gwei");
const priority = parseUnits("0.5", "gwei");

// 3. frais = gaz × (base + priorité)  (résultat en wei)
const frais = gasUsed * (base + priority);

// 4. conversions pour comparer avec « Transaction Fee »
console.log("Frais en wei :", frais.toString());
console.log("Frais en gwei:", formatUnits(frais, "gwei"));
console.log("Frais en ETH :", formatEther(frais));
