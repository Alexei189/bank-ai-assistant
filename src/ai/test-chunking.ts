import { splitIntoChunks } from "./chunking.js";

// Test 1: обычное разбиение
const chunks = splitIntoChunks(
  "Для открытия счёта нужен документ удостоверяющий личность",
  4
);

console.log("Test 1:", chunks);

// Test 2: разбиение с overlap
const overlappingChunks = splitIntoChunks(
  "Для открытия счёта нужен документ удостоверяющий личность",
  4,
  2
);

console.log("Test 2:", overlappingChunks);

// Test 3: пустой текст
try {
  splitIntoChunks("   ", 4);
} catch (error) {
  console.log("Test 3:", (error as Error).message);
}

// Test 4: некорректный overlap
try {
  splitIntoChunks("Тестовый текст", 4, 4);
} catch (error) {
  console.log("Test 4:", (error as Error).message);
}