// Jalankan: node src/utils/kmeans.check.js
import assert from "node:assert/strict";
import { clusterDanger } from "./kmeans.js";

const data = [
  { name: "Sei Tualang Raso", kriminal: 154 },
  { name: "Teluk Nibung", kriminal: 105 },
  { name: "Tanjungbalai Utara", kriminal: 211 },
  { name: "Datuk Bandar", kriminal: 77 },
  { name: "Tanjungbalai Selatan", kriminal: 132 },
  { name: "Datuk Bandar Timur", kriminal: 110 },
];

// Hasil sesuai artikel (K=3)
assert.deepEqual(
  Object.fromEntries(clusterDanger(data).map((d) => [d.name, d.level])),
  {
    "Sei Tualang Raso": "MEDIUM",
    "Teluk Nibung": "MEDIUM",
    "Tanjungbalai Utara": "HIGH",
    "Datuk Bandar": "LOW",
    "Tanjungbalai Selatan": "MEDIUM",
    "Datuk Bandar Timur": "MEDIUM",
  }
);
assert.deepEqual(clusterDanger([]), []);
assert.equal(clusterDanger([{ name: "A", kriminal: 0 }])[0].level, "LOW");

console.log("kmeans ok");
process.exit(0);
