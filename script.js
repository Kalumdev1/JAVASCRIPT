// -------------------
// Fonctions de manipulation de chaînes
// -------------------

// 1. Inverser une chaîne
function reverseString(str) {
  let result = "";
  for (let i = str.length - 1; i >= 0; i--) {
    result = result + str[i];
  }
  return result;
}

// 2. Compter les caractères
function countCharacters(str) {
  return str.length;
}

// 3. Mettre les mots en majuscule
function capitalizeWords(sentence) {
  let words = sentence.split(" ");
  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    words[i] = word[0].toUpperCase() + word.slice(1);
  }
  return words.join(" ");
}

// -------------------
// Fonctions de tableau
// -------------------

// 4. Trouver le maximum
function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

// 5. Trouver le minimum
function findMin(arr) {
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}

// 6. Somme du tableau
function sumArray(arr) {
  let somme = 0;
  for (let i = 0; i < arr.length; i++) {
    somme = somme + arr[i];
  }
  return somme;
}

// 7. Filtrer le tableau (garde seulement les nombres > 10)
function filterArray(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 10) {
      result.push(arr[i]);
    }
  }
  return result;
}

// -------------------
// Fonctions mathématiques
// -------------------

// 8. Factorielle
function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result = result * i;
  }
  return result;
}

// 9. Vérification des nombres premiers
function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i < n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// 10. Suite de Fibonacci
function fibonacci(terms) {
  let sequence = [0, 1];
  for (let i = 2; i < terms; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence;
}

// -------------------
// Tests
// -------------------
console.log("Inverser :", reverseString("Bonjour"));
console.log("Compter :", countCharacters("Bonjour"));
console.log("Majuscules :", capitalizeWords("bonjour tout le monde"));

let numbers = [5, 12, 3, 45, 7, 19];
console.log("Max :", findMax(numbers));
console.log("Min :", findMin(numbers));
console.log("Somme :", sumArray(numbers));
console.log("Filtré (>10) :", filterArray(numbers));

console.log("Factorielle (5) :", factorial(5));
console.log("Est premier (7) :", isPrime(7));
console.log("Fibonacci (10) :", fibonacci(10));
