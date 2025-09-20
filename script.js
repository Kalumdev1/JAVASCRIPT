// Fonctions de manipulation de chaînes
function reverseString(str) {
  let result = "";
  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }
  return result;
}

function countCharacters(str) {
  return str.length;
}

function capitalizeWords(sentence) {
  let words = sentence.split(" ");
  for (let i = 0; i < words.length; i++) {
    words[i] = words[i][0].toUpperCase() + words[i].slice(1);
  }
  return words.join(" ");
}

// Fonctions de tableau
function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
  }
  return max;
}

function findMin(arr) {
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) min = arr[i];
  }
  return min;
}

function sumArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

function filterArray(arr, condition) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (condition(arr[i])) result.push(arr[i]);
  }
  return result;
}

// Fonctions mathématiques
function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) result *= i;
  return result;
}

function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i < n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function fibonacci(terms) {
  let sequence = [0, 1];
  for (let i = 2; i < terms; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence;
}

// Tests simples
console.log("Inverser 'Bonjour':", reverseString("Bonjour"));
console.log("Compter 'Bonjour':", countCharacters("Bonjour"));
console.log("Majuscules 'bonjour tout le monde':", capitalizeWords("bonjour tout le monde"));

let numbers = [5, 12, 3, 45, 7, 19];
console.log("Max:", findMax(numbers));
console.log("Min:", findMin(numbers));
console.log("Somme:", sumArray(numbers));
console.log("Filtré (>10):", filterArray(numbers, n => n > 10));

console.log("Factorielle (5):", factorial(5));
console.log("Est premier (7):", isPrime(7));
console.log("Fibonacci (10 termes):", fibonacci(10));
