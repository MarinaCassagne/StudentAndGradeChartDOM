//----------EXERCICE 1---------------
console.log("---EXERCICE 1---");

// Driver age
let age = 35;
// Driving license
let license = true;
// Number of years of license
let yearsOfLicense = 2;
// Number of accident
let numberAccident = 0;
// Number of years of loyalty
let yearsOfLoyalty = 2;
// Tarif assurance
let tarif;

console.log(`Age du conducteur : ${age}`);
console.log(`Permis : ${license}`);
console.log(`Nombre d'année de permis : ${yearsOfLicense}`);
console.log(`Nombre d'accident : ${numberAccident}`);
console.log(`Nombre d'année de fidélité : ${numberAccident}`);

if (
  (age < 25 &&
    license === true &&
    yearsOfLicense < 2 &&
    numberAccident === 0) ||
  (age >= 25 &&
    license === true &&
    ((yearsOfLicense < 2 && numberAccident === 1) ||
      (yearsOfLicense >= 2 && numberAccident === 2)))
) {
  if (yearsOfLoyalty > 1) {
    tarif = "TARIF C";
    console.log(tarif);
  } else {
    tarif = "TARIF D";
    console.log(tarif);
  }
} else if (
  age >= 25 &&
  license === true &&
  ((yearsOfLicense < 2 && numberAccident === 0) ||
    (yearsOfLicense >= 2 && numberAccident === 1))
) {
  if (yearsOfLoyalty > 1) {
    tarif = "TARIF B";
    console.log(tarif);
  } else {
    tarif = "TARIF C";
    console.log(tarif);
  }
} else if (
  age >= 25 &&
  license === true &&
  yearsOfLicense >= 2 &&
  numberAccident === 0
) {
  if (yearsOfLoyalty > 1) {
    tarif = "TARIF A";
    console.log(tarif);
  } else {
    tarif = "TARIF B";
    console.log(tarif);
  }
} else {
  console.log("REFUSER");
}

//----------EXERCICE 2---------------
console.log("---EXERCICE 2---");

function CalculPrixPhotocopie(n) {
  // let n; //nombre de photocopie
  const priceDix = 0.1; //prix des 10 premières photocopies
  const priceVingt = 0.09; //prix des 20 photocopies suivantes
  const priceOver = 0.08; //prix des photocopies supérieures à 30 pages
  let totatPrice; //total du prix des n photocopies

  if (Number.isInteger(n)) {
    if (n > 0 && n < 10) {
      let totatPrice = priceDix * n;
      console.log(`Prix:${totatPrice}€ pour ${n} photocopie`);
    } else if (n >= 10 && n < 30) {
      totatPrice = priceDix * 10 + (n - 10) * priceVingt;
      console.log(`Prix:${totatPrice}€ pour ${n} photocopie`);
    } else if (n >= 30) {
      totatPrice = priceDix * 10 + 20 * priceVingt + (n - 30) * priceOver;
      console.log(`Prix:${totatPrice}€ pour ${n} photocopie`);
    } else {
      console.log("Erreur");
    }
  } else {
    console.log("Erreur");
  }
}

CalculPrixPhotocopie(100);

//----------EXERCICE 3---------------
console.log("---EXERCICE 3---");

let gender = "man";
age = 25;

if (gender === "man" && age >= 18) {
  let taxRate = (10 * age) / 100;
  console.log(`Imposable à ${taxRate} %`);
} else if (gender === "woman" && age >= 18 && age < 25) {
  taxRate = (8 * age) / 100;
  console.log(`Imposable à ${taxRate} %`);
} else if (gender === "woman" && age >= 25 && age <= 35) {
  taxRate = (5 * age) / 100;
  console.log(`Imposable à ${taxRate} %`);
} else {
  console.log("Non imposable");
}

//----------EXERCICE 4---------------
console.log("---EXERCICE 4---");

// L'idée est de décrémenter une étoile à chaque passage de la boucle
// En considérant ma chaîne de caractère comme un tableau chaque lettre a un index
// Définir une variable
let starD = "*********";
// Afficher ma variable = chaîne de caractère
console.log(starD);
// à chaque itération de boucle enlever un caractère
for (let i = starD.length; i > 0; i--) {
  console.log(starD[i]);
}

//----------EXERCICE 5---------------
console.log("---EXERCICE 5---");

let starI = ""; //L'idée est d'incrémenter une étoile à chaque passage de boucle
for (let row = 1; row <= 10; row++) {
  starI = starI + "*";
  console.log(starI);
}

//----------EXERCICE 6---------------
console.log("---EXERCICE 6---");

let fruits = ["Banane", "Pomme", "Fraise", "Fraise", "Banane", "Banane"];
for (let i = 0; i < fruits.length; i++) {
  // fruitsAtrouver = fruits[i];
  // console.log(`Fruit i : ${fruits[i]}`);
  //fruits[i] soit comparé à fruits[j] = fruits[i] + 1 position
  for (let j = i + 1; j < fruits.length; j++) {
    // console.log(`Fruit j : ${fruits[j]}`);
    if (fruits[i] === fruits[j]) {
      console.log(
        `Doublon !! le fruit ${fruits[j]} est en double dans la liste`
      );
    }
  }
}

//----------EXERCICE 7---------------
console.log("---EXERCICE 7---");

// Créer une liste
//-----------------------0 1 2 3 4 //index des nombres dans le tableau
let ListNumberToStore = [0, 3, 4, 6, 2];
// let i = ListNumberToStore.length-1; //index de position de mon numberToStore[i]
// let k = i-1; //index de position de mon numberToCompare
// Afficher la liste de nombre
// console.log(ListNumberToStore);

// SI i=4 ListNumberToStore[4] (ex:2) < ListNumberToStore[3] (ex:6)
// console.log(ListNumberToStore[i]);
// console.log(ListNumberToStore[k]);
// if (ListNumberToStore[i] < ListNumberToStore[k]) {

//ALORS
// Switcher/inverser ListNumberToStore[i] avec ListNumberToStore[k]
//[ListNumberToStore[k], ListNumberToStore[i]] = [ListNumberToStore[i], ListNumberToStore[k]];

// Afficher liste
//console.log(ListNumberToStore);
//}

// SI numberToCheck (ex:2) > numberToCompare (ex:0)
// OU
// SI numberToCheck = numberToCompare
// ALORS
// ne rien faire
// Afficher la liste

//Pour parcourir tout la liste pour la mettre dans l'ordre croissant :
//Faire une boucle qui parcours la liste en partant de la fin et qui décrément de 1 en 1 et implémenter la partie ligne 155 à 178
//Initialisation à la longueur de mon tableau -1 car l'index d'un tableau commence à 0
// function TriAbulles (ListNumberToStore) {
// --Boucle 1--
// for (i = ListNumberToStore.length-1 ; i > 0 ; i--)
// {
//     let k = i-1;
//     console.log(ListNumberToStore[i]);
//     console.log(ListNumberToStore[k]);
//     if (ListNumberToStore[i] < ListNumberToStore[k]) {
//     // ALORS
//     // Switcher/inverser ListNumberToStore[i] avec ListNumberToStore[j]
//     [ListNumberToStore[k], ListNumberToStore[i]] = [ListNumberToStore[i], ListNumberToStore[k]];
//     // Afficher liste
//     console.log(ListNumberToStore);
//     }
// }}

// TriAbulles([50,49,5,8,100]);
/*
100 < 8 -> false alors ne rien faire
8 < 5 -> false alors ne rien faire
5 < 49 -> true alors [49, 5] = [5, 49]
5 < 50 -> true alors [50, 5] = [5, 50]*/
ListNumberToStore = [5, 50, 49, 8, 100];

/* Du coup il faut répéter cette boucle 1 jusqu'à que (ListNumberToStore[i] < ListNumberToStore[k]) = false ce qui veut dire
qu'il faut créer une deuxième boucle */

function TriAbulles(ListNumberToStore) {
  // Afficher la liste à trier
  console.log("Liste à trier : " + ListNumberToStore);
  //boucle 1
  let change = true;
  for (i = 0; change === true; i++) {
    change = false;
    //boucle 2
    for (i = ListNumberToStore.length - 1; i > 0; i--) {
      let h = i - 1;
      // console.log(ListNumberToStore[i]);
      // console.log(ListNumberToStore[h]);
      if (ListNumberToStore[i] < ListNumberToStore[h]) {
        // ALORS
        // Switcher/inverser ListNumberToStore[i] avec ListNumberToStore[j]
        [ListNumberToStore[h], ListNumberToStore[i]] = [
          ListNumberToStore[i],
          ListNumberToStore[h],
        ];
        change = true;
      }
    }
  }
  // Afficher liste
  console.log("Liste triée dans l'ordre croissant : " + ListNumberToStore);
}

TriAbulles([74, 2, 27, 9, 34, 16, 55, 99]);

//----------EXERCICE 8---------------
console.log("---EXERCICE 8---");
//Écrire un algorithme qui vérifie si le mot entré par l'utilisateur est un palindrome

function TesterMotSiPalindrome(motAverifier) {
  let motInverser = "";
  console.log(`Le mot ${motAverifier} est-il un palindrome ?`);
  for (let j = motAverifier.length - 1; j >= 0; j--) {
    // console.log("Sens de lecture de droite à gauche du mot :" + motAverifier[j]);
    motInverser = motInverser + motAverifier[j];
  }
  console.log(
    `Si on lit le mot ${motAverifier} de droite à gauche, alors on obtient : ${motInverser}.`
  );

  if (motAverifier === motInverser) {
    console.log("Ce mot est donc un palindrome.");
  } else {
    console.log("Ce mot n'est donc pas un palindrome.");
  }
}

TesterMotSiPalindrome("");

//----------EXERCICE 10---------------
console.log("---EXERCICE 10---");
// for (let row = 0, row < 4, row+2) {
// console.log(#*#*#*#*#*);
// }

//----------EXERCICE 11---------------
console.log("---EXERCICE 11---");

let mot; //entrée de l'utilisateur
let n; //décale de n rang de l'alphabet les lettres d'un mot
function DecaleAlphabetMot(mot, n) {
  let alphabet = "abcdefghijklmnopqrstuvwxyz";
  let newmot = "";
  for (i = 0; i < mot.length; i++) {
    for (j = 0; j < alphabet.length; j++) {
      if (mot[i] === alphabet[j]) {
        console.log(`La lettre ${mot[i]}`);
        j = j + n;
        console.log(`en décalant de ${n} rang devient ${alphabet[j]}`);
        newmot = newmot + alphabet[j];
      }
    }
  }
  console.log(newmot);
}

DecaleAlphabetMot("banane", 3);

//UNE CHAINE DE CARACTÈRE N'EST PAS UN TABLEAU!!!!!
//==> on ne peut pas remplacer une lettre dans une chaîne de caractère
let mottest = ["b", "a", "n", "a", "n", "e"];
mottest[0] = "e";
console.log(mottest);// resultat [ "e", "a", "n", "a", "n", "e" ]

//----------EXERCICE 12---------------
console.log("---EXERCICE 12---");

let startWord;
let addWord;
let finishWord;

function AjoutWord(startWord, addWord, finishWord) {
  for (i = 0; startWord.length < finishWord.length; i++) {
    startWord = startWord + addWord;
  }
  console.log(startWord);
}

AjoutWord("mouah", "ah", "mouahahahahahah");

//----------EXERCICE 13---------------
console.log("---EXERCICE 13---");
let kilometre = 15;
let nombreDePassager = 3;

const tarifParKm = 0.6;
const reducPassager = 0.5;
let totalfraisKilometrique = kilometre * 0.6 - 0.5 * nombreDePassager;
let prixParPassager = totalfraisKilometrique / nombreDePassager;

console.log(`Nombre de passager: ${nombreDePassager}`);
console.log(`Nombre de km: ${kilometre}`);
console.log(
  `Montant total des frais kilométrique : ${totalfraisKilometrique}€ soit ${prixParPassager}€ par passager`
);

//----------EXERCICE 14---------------
console.log("---EXERCICE 14---");
let etudiants = [
  { nom: "Agathe", note: 14 },
  { nom: "Wlad", note: 17 },
  { nom: "Yohann", note: 16 },
  { nom: "Laureline", note: 17 },
  { nom: "Christian", note: 12 },
  { nom: "Yannick", note: 19 },
  { nom: "Kaique", note: 17 },
  { nom: "Angélique", note: 18 },
  { nom: "Dorian", note: 15 },
  { nom: "Emmanuel", note: 16 },
  { nom: "Jeremy", note: 13 },
  { nom: "Sylvain", note: 17 },
  { nom: "Yann", note: 15 },
  { nom: "Amin", note: 16 },
];


let etudiantsSup = [];

for (i = 0; i < etudiants.length; i++) {
  if (etudiants[i].note > 15) {
    //Mettre dans une liste les étudiants ayant une note supérieure à 15
    etudiantsSup[etudiantsSup.length] = etudiants[i];
  }
}

//Afficher la liste des étudiants ayant une note supérieure à 15
console.log(etudiantsSup);

//Trier les étudiants par ordre alphabétique de leur nom
let change = true; //permet de tracer quand un switch est fait dans le tableau
for (i = 0; change === true; i++) {
  change = false;
  for (i = 0; i < etudiantsSup.length - 1; i++) {
    //console.log(etudiantsSup[i].nom);
    let j = i + 1;
    //console.log(etudiantsSup[j].nom);
    if (etudiantsSup[i].nom > etudiantsSup[j].nom) {
      change = true;
      [etudiantsSup[i].nom, etudiantsSup[j].nom] = [
        etudiantsSup[j].nom,
        etudiantsSup[i].nom,
      ];
    }
  }
}

//Afficher la liste des étudiants ayant une note supérieure à 15 avec leur nom trier dans l'ordre croissant
console.log(etudiantsSup); //

//Calculer la moyenne des étudiants ayant une note supérieure à 15
let sommeDesNotesSup = 0;
for (i = 0; i < etudiantsSup.length; i++) {
  sommeDesNotesSup = sommeDesNotesSup + etudiantsSup[i].note;
}
//Afficher la somme des notes
console.log(`La somme des notes est de : ${sommeDesNotesSup}`);
// Calculer la moyenne
let moyenneDesNotesSup = sommeDesNotesSup / etudiantsSup.length;
console.log(`La moyenne des notes strictement supérieures à 15 est de : ${moyenneDesNotesSup}`);

//----------EXERCICE 14 BIS---------------
console.log("---EXERCICE 14 BIS---");
//
const etudiantsNew = [
  { nom: "Alice", note: 85 },
  { nom: "benjamin", note: 92 },
  { nom: "Claire", note: 78 },
  { nom: "david", note: 88 },
  { nom: "Emma", note: 95 },
  { nom: "fabien", note: 67 },
  { nom: "Gabriel", note: 90 },
  { nom: "helene", note: 73 },
  { nom: "Isabelle", note: 82 },
  { nom: "jacques", note: 76 },
  { nom: "Kevin", note: 89 },
  { nom: "laura", note: 91 },
  { nom: "Marc", note: 84 },
  { nom: "nathalie", note: 79 },
  { nom: "Olivier", note: 87 },
  { nom: "pierre", note: 93 },
  { nom: "Quentin", note: 80 },
  { nom: "roxane", note: 77 },
  { nom: "Sophie", note: 94 },
  { nom: "thomas", note: 86 },
  { nom: "Ulysse", note: 81 },
  { nom: "valerie", note: 75 },
  { nom: "William", note: 83 },
  { nom: "xavier", note: 70 },
  { nom: "Yann", note: 88 },
  { nom: "zoe", note: 92 },
  { nom: "Adrien", note: 85 },
  { nom: "brigitte", note: 78 },
  { nom: "Camille", note: 89 },
  { nom: "damien", note: 91 },
  { nom: "Elise", note: 87 },
  { nom: "françois", note: 76 },
  { nom: "Gaëlle", note: 84 },
  { nom: "hugo", note: 93 },
  { nom: "Ingrid", note: 79 },
  { nom: "julien", note: 88 },
  { nom: "Karine", note: 82 },
  { nom: "lucas", note: 90 },
  { nom: "Mathilde", note: 95 },
  { nom: "nicolas", note: 77 },
  { nom: "Océane", note: 86 },
  { nom: "paul", note: 80 },
  { nom: "Quentin", note: 83 },
  { nom: "rachel", note: 75 },
  { nom: "Samuel", note: 92 },
  { nom: "thibault", note: 89 },
  { nom: "Ursula", note: 78 },
  { nom: "vincent", note: 91 },
  { nom: "Wendy", note: 87 },
  { nom: "xena", note: 76 },
  { nom: "Yasmine", note: 84 },
  { nom: "zacharie", note: 93 },
  { nom: "Amélie", note: 79 },
  { nom: "bruno", note: 88 },
  { nom: "Chloé", note: 82 },
  { nom: "dylan", note: 90 },
  { nom: "Estelle", note: 95 },
  { nom: "fabrice", note: 77 },
  { nom: "Géraldine", note: 86 },
  { nom: "henri", note: 80 },
  { nom: "Inès", note: 83 },
  { nom: "jean", note: 75 },
  { nom: "Kévin", note: 92 },
  { nom: "léa", note: 89 },
  { nom: "Mélanie", note: 78 },
  { nom: "nathan", note: 91 },
  { nom: "Ophélie", note: 87 },
  { nom: "patrick", note: 76 },
  { nom: "Quentin", note: 84 },
  { nom: "rémi", note: 93 },
  { nom: "Sarah", note: 79 },
  { nom: "Earah", note: 79 },
  { nom: "théo", note: 88 },
  { nom: "Ugo", note: 82 },
  { nom: "valentin", note: 90 },
  { nom: "Wendy", note: 95 },
  { nom: "xavier", note: 77 },
  { nom: "Yohan", note: 86 },
  { nom: "zoé", note: 80 },
  { nom: "Antoine", note: 83 },
  { nom: "bernadette", note: 75 },
  { nom: "Cédric", note: 92 },
  { nom: "diane", note: 89 },
  { nom: "Élodie", note: 78 },
  { nom: "franck", note: 91 },
  { nom: "Guillaume", note: 87 },
  { nom: "hélène", note: 76 },
  { nom: "Isabelle", note: 84 },
  { nom: "jules", note: 93 },
  { nom: "Kevin", note: 79 },
  { nom: "laetitia", note: 88 },
  { nom: "Maxime", note: 82 },
  { nom: "nadine", note: 90 },
  { nom: "Olivier", note: 95 },
  { nom: "pascal", note: 77 },
  { nom: "Quentin", note: 86 },
  { nom: "romain", note: 80 },
  { nom: "Stéphanie", note: 83 },
  { nom: "thomas", note: 75 },
  { nom: "Ulysse", note: 92 },
  { nom: "valérie", note: 89 },
];

// Instructions exo 
// 1-Dans la liste de nom du tableau etudiantsNew, remplacer les minuscules et les lettres diacritiques par des lettres majuscules
// 2-Classer les nom par ordre croissant

// ================================
// VARIABLES
// ================================

//Variable de l'alphabet en lettre minuscule
const alphabetMinuscule = "abcdefghijklmnopqrstuvwxyz";
//BOUCLE permettant de parcourir la chaîne de caractère alphabetMinuscule
// for (k = 0; k < alphabetMinuscule.length; k++)
// {
//   console.log(alphabetMinuscule[k]);
// }
//TEST RÉUSSI ✅

//Variable de l'alphabet en lettre MAJUSCULE
const alphabetMajuscule = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
//BOUCLE permettant de parcourir la chaîne de caractère alphabetMajuscule
// for (k = 0; k < alphabetMajuscule.length; k++)
// {
//   console.log(alphabetMajuscule[k]);
// }
//TEST RÉUSSI ✅

//Variable des lettres diacritiques
const lettresDiacritiques =
  "ÀÁÂÃÄÅĀĂĄÇĆĈĊČĎĐÈÉÊËĒĔĖĘĚĜĞĠĢĤĦÌÍÎÏĨĪĬĮİĴĶĹĻĽŁÑŃŅŇŊÒÓÔÕÖØŌŎŐŔŖŘŚŜŞŠẞŤŢŦÙÚÛÜŨŪŬŮŰŲŴÝŶŸŹŻŽàáâãäåāăąçćĉċčďđèéêëēĕėęěģĝğġģĥħìíîïĩīĭįıĵķĺļľłñńņňŋòóôõöøōŏőŕŗřśŝşšßťţŧùúûüũūŭůűųŵýŷÿźżž";
//BOUCLE permettant de parcourir la chaîne de caractère lettresDiacritiques
// for (m = 0; m < lettresDiacritiques.length; m++) {
//   console.log(lettresDiacritiques[m]);
// }
//TEST RÉUSSI ✅

//Tableau de correspondance entre lettreDiacrétiques et alphabet en lettre MAJUSCULE
const correspondanceLettreMajusculeLettreDiacritiques = [
  { //lettre A
    lettreAlphabetMajuscule: alphabetMajuscule[0],
    //lettre ÀÁÂÃÄÅĀĂĄ àáâãäåāăą
    lettresDiacritiques:
      lettresDiacritiques[0] +
      lettresDiacritiques[1] +
      lettresDiacritiques[2] +
      lettresDiacritiques[3] +
      lettresDiacritiques[4] +
      lettresDiacritiques[5] +
      lettresDiacritiques[6] +
      lettresDiacritiques[7] +
      lettresDiacritiques[8] +
      lettresDiacritiques[88] +
      lettresDiacritiques[89] +
      lettresDiacritiques[90] +
      lettresDiacritiques[91] +
      lettresDiacritiques[92] +
      lettresDiacritiques[93] +
      lettresDiacritiques[94] +
      lettresDiacritiques[95] +
      lettresDiacritiques[96] 
  },
  { //lettre C
    lettreAlphabetMajuscule: alphabetMajuscule[2],
    //lettre ÇĆĈĊČ çćĉċč
    lettresDiacritiques:
      lettresDiacritiques[9] +
      lettresDiacritiques[10] +
      lettresDiacritiques[11] +
      lettresDiacritiques[12] +
      lettresDiacritiques[13] +
      lettresDiacritiques[98] +
      lettresDiacritiques[99] +
      lettresDiacritiques[100] +
      lettresDiacritiques[101]
  },
  {//lettre D
    lettreAlphabetMajuscule: alphabetMajuscule[3],
    //lettre ĎĐ ďđ
    lettresDiacritiques:
      lettresDiacritiques[14] +
      lettresDiacritiques[15] +
      lettresDiacritiques[102] +
      lettresDiacritiques[103]
      },
  {//lettre E
    lettreAlphabetMajuscule: alphabetMajuscule[4],
    //lettre ÈÉÊËĒĔĖĘĚ èéêëēĕėęě
    lettresDiacritiques:
      lettresDiacritiques[16] +
      lettresDiacritiques[17] +
      lettresDiacritiques[18] +
      lettresDiacritiques[19] +
      lettresDiacritiques[20] +
      lettresDiacritiques[21] +
      lettresDiacritiques[22] +
      lettresDiacritiques[23] +
      lettresDiacritiques[24] +
      lettresDiacritiques[104] +
      lettresDiacritiques[105] +
      lettresDiacritiques[106] +
      lettresDiacritiques[107] +
      lettresDiacritiques[108] +
      lettresDiacritiques[109] +
      lettresDiacritiques[110] +
      lettresDiacritiques[111] +
      lettresDiacritiques[112] 
      },
  {//lettre G
    lettreAlphabetMajuscule: alphabetMajuscule[6],
    //lettre ĜĞĠĢ ģĝğġģ
    lettresDiacritiques:
      lettresDiacritiques[25] +
      lettresDiacritiques[26] +
      lettresDiacritiques[27] +
      lettresDiacritiques[28] +
      lettresDiacritiques[113] +
      lettresDiacritiques[114] +
      lettresDiacritiques[115] +
      lettresDiacritiques[116] +
      lettresDiacritiques[117] 
      },
  {//lettre H
    lettreAlphabetMajuscule: alphabetMajuscule[7],
    //lettre ĤĦ ĥħ
    lettresDiacritiques:
      lettresDiacritiques[29] +
      lettresDiacritiques[30] +
      lettresDiacritiques[118]+
      lettresDiacritiques[119]

      },
  {//lettre I
    lettreAlphabetMajuscule: alphabetMajuscule[8],
    //lettre ÌÍÎÏĨĪĬĮİ ìíîïĩīĭįı
    lettresDiacritiques:
      lettresDiacritiques[31] +
      lettresDiacritiques[32] +
      lettresDiacritiques[33] +
      lettresDiacritiques[34] +
      lettresDiacritiques[35] +
      lettresDiacritiques[36] +
      lettresDiacritiques[37] +
      lettresDiacritiques[38] +
      lettresDiacritiques[39] +
      lettresDiacritiques[120] +
      lettresDiacritiques[121] +
      lettresDiacritiques[123] +
      lettresDiacritiques[124] +
      lettresDiacritiques[125] +
      lettresDiacritiques[126] +
      lettresDiacritiques[127] +
      lettresDiacritiques[128]
      },
  {//lettre J
    lettreAlphabetMajuscule: alphabetMajuscule[9],
    //lettre Ĵ ĵ
    lettresDiacritiques:
      lettresDiacritiques[40] +
      lettresDiacritiques[129]
      },
  {//lettre K
    lettreAlphabetMajuscule: alphabetMajuscule[10],
    //lettre Ķ ķ
    lettresDiacritiques:
      lettresDiacritiques[41] +
      lettresDiacritiques[130]       
      },
  {//lettre L
    lettreAlphabetMajuscule: alphabetMajuscule[11],
    //lettre ĹĻĽŁ ĺļľł
    lettresDiacritiques:
      lettresDiacritiques[42] +
      lettresDiacritiques[43] +
      lettresDiacritiques[44] +
      lettresDiacritiques[45] +
      lettresDiacritiques[131] +
      lettresDiacritiques[132] +
      lettresDiacritiques[133] +
      lettresDiacritiques[134]
      },
  {//lettre N
    lettreAlphabetMajuscule: alphabetMajuscule[13],
    //lettre ÑŃŅŇŊ ñńņňŋ
    lettresDiacritiques:
      lettresDiacritiques[46] +
      lettresDiacritiques[47] +
      lettresDiacritiques[48] +
      lettresDiacritiques[49] +
      lettresDiacritiques[50] +
      lettresDiacritiques[135] +
      lettresDiacritiques[136] + 
      lettresDiacritiques[137] +
      lettresDiacritiques[138] +
      lettresDiacritiques[139]       
      },  
  {//lettre O
    lettreAlphabetMajuscule: alphabetMajuscule[14],
    //lettre ÒÓÔÕÖØŌŎŐ òóôõöøōŏő
    lettresDiacritiques:
      lettresDiacritiques[51] +
      lettresDiacritiques[52] +
      lettresDiacritiques[53] +
      lettresDiacritiques[54] +
      lettresDiacritiques[55] +
      lettresDiacritiques[56] +
      lettresDiacritiques[57] +
      lettresDiacritiques[58] +
      lettresDiacritiques[59] +
      lettresDiacritiques[140] +
      lettresDiacritiques[141] +
      lettresDiacritiques[142] +
      lettresDiacritiques[143] +
      lettresDiacritiques[144] +
      lettresDiacritiques[145] +
      lettresDiacritiques[146] +
      lettresDiacritiques[147] +
      lettresDiacritiques[148]

      },
  {//lettre R
    lettreAlphabetMajuscule: alphabetMajuscule[17],
    //lettre ŔŖŘ ŕŗř
    lettresDiacritiques:
      lettresDiacritiques[60] +
      lettresDiacritiques[61] +
      lettresDiacritiques[62] +
      lettresDiacritiques[149] +
      lettresDiacritiques[150] +
      lettresDiacritiques[151]
      },  
  {//lettre S
    lettreAlphabetMajuscule: alphabetMajuscule[18],
    //lettre ŚŜŞŠẞ śŝşšß
    lettresDiacritiques:
      lettresDiacritiques[63] +
      lettresDiacritiques[64] +
      lettresDiacritiques[65] +
      lettresDiacritiques[66] +
      lettresDiacritiques[67] +
      lettresDiacritiques[152] +
      lettresDiacritiques[153] +
      lettresDiacritiques[154] +
      lettresDiacritiques[155] +
      lettresDiacritiques[156] 

      },
  {//lettre T
    lettreAlphabetMajuscule: alphabetMajuscule[19],
    //lettre ŤŢŦ ťţŧ
    lettresDiacritiques:
      lettresDiacritiques[68] +
      lettresDiacritiques[69] +
      lettresDiacritiques[70] +
      lettresDiacritiques[157] +
      lettresDiacritiques[158] +
      lettresDiacritiques[159] 

      },
  {//lettre U
    lettreAlphabetMajuscule: alphabetMajuscule[20],
    //lettre ÙÚÛÜŨŪŬŮŰŲ ùúûüũūŭůűų
    lettresDiacritiques:
      lettresDiacritiques[71] +
      lettresDiacritiques[72] +
      lettresDiacritiques[73] +
      lettresDiacritiques[74] +
      lettresDiacritiques[75] +
      lettresDiacritiques[76] +
      lettresDiacritiques[77] +
      lettresDiacritiques[78] +
      lettresDiacritiques[79] +
      lettresDiacritiques[80] +
      lettresDiacritiques[160] +
      lettresDiacritiques[161] +
      lettresDiacritiques[162] +
      lettresDiacritiques[163] +
      lettresDiacritiques[164] +
      lettresDiacritiques[165] +
      lettresDiacritiques[166] +
      lettresDiacritiques[167] +
      lettresDiacritiques[168] +
      lettresDiacritiques[169] 
      },
  {//lettre W
    lettreAlphabetMajuscule: alphabetMajuscule[22],
    //lettre Ŵ ŵ
    lettresDiacritiques:
      lettresDiacritiques[81] +
      lettresDiacritiques[170]
      
      },
  {//lettre Y
    lettreAlphabetMajuscule: alphabetMajuscule[24],
    //lettre ÝŶŸ ýŷÿ
    lettresDiacritiques:
      lettresDiacritiques[82]+
      lettresDiacritiques[83]+
      lettresDiacritiques[84] +
      lettresDiacritiques[171] +
      lettresDiacritiques[172] +
      lettresDiacritiques[173]
      },
  {//lettre Z
    lettreAlphabetMajuscule: alphabetMajuscule[25],
    //lettre ŹŻŽ źżž
    lettresDiacritiques:
      lettresDiacritiques[85]+
      lettresDiacritiques[86]+
      lettresDiacritiques[87] +
      lettresDiacritiques[174] +
      lettresDiacritiques[175] +
      lettresDiacritiques[176] 
      },
];

//TEST du tableau de correspondance avec la lettre diacritique ñ pour renvoyer la lettre de l'alphabet majuscule correspondant
let lettresDiacritiquesAchercher = "ñ";
console.log(lettresDiacritiquesAchercher);
// for (q = 0; q < correspondanceLettreMajusculeLettreDiacritiques.length; q++) 
// {
//     console.log(correspondanceLettreMajusculeLettreDiacritiques[q].lettresDiacritiques);
    
//   for (r = 0; r < correspondanceLettreMajusculeLettreDiacritiques[q].lettresDiacritiques.length ; r++) 
//     {
//       if (lettresDiacritiquesAchercher === correspondanceLettreMajusculeLettreDiacritiques[q].lettresDiacritiques[r]) 
//         {
//           let temp;
//           temp = lettresDiacritiquesAchercher;
//           console.log(temp);
//           temp = correspondanceLettreMajusculeLettreDiacritiques[q].lettreAlphabetMajuscule;
//           console.log(`Après remplacemenet/conversion on obtient ${temp}`);
//         }
//     }  
// }
//TEST RÉUSSI ✅

// Faire bloucles pour parcourir chaque nom du tableau chaque lettre du nom
  // SI la lettre est une minuscule ALORS la remplacer par une lettre de alphabetMajuscule
  // SI la lettre est une lettresDiacritiques ALORS la remplacer par une une lettre de alphabetMajuscule
  // SI la lettre est une majuscule ALORS ne pas la remplacer


for (n = 0; n < etudiantsNew.length; n++) //BOUCLE permettant de parcourir chaque nom de la liste
{  console.log(etudiantsNew[n].nom);//Affiche le nom à convertir
   

  //Vérifier si dans les noms il y a des lettres minuscules et les convertir si nécessaire en lettre majuscule
  for (p = 0; p < etudiantsNew[n].nom.length; p++) //BOUCLE permettant de parcourir chaque lettre du nom sélectionné (etudiantsNew[n].nom) de la liste
  { 
    console.log(etudiantsNew[n].nom[p]);//Affiche chaque lettre du nom etudiantsNew[n].nom à convertir
    for (k = 0; k < alphabetMinuscule.length; k++) //BOUCLE permettant de parcourir chaque lettre de l'alphabet en minuscule pour identifier si etudiantsNew[n].nom[p] est une minuscule
    {
      //Console.log(alphabetMinuscule[k]);//Affiche chaque lettre de l'alphabet en minuscule

      //Identifier les letttres minuscules présentes dans le nom pour les remplacer par une majuscule
      if (etudiantsNew[n].nom[p] === alphabetMinuscule[k]) 
      {
        //Faire la correspondance avec alphabetMajuscule
        let temp;
        temp = etudiantsNew[n].nom[p]; //Stocker la lettre minuscule identifiée dans une variable temporaire pour ne pas écraser la donnée initiale
        console.log(`La lettre minuscule ${temp} a été identifié dans le nom ${etudiantsNew[n].nom}`);
        temp = alphabetMajuscule[k]; // Manipulation pour remplacer la lettre minuscule identifié par ma lettre majuscule équivalente
        console.log(`Après remplacemenet/conversion de la lettre minuscule, on obtient ${temp}`);//Affiche le résultat de la conversion de la lettre minuscule en lettre majusucle
        etudiantsNew[n].nom[p] = temp;
      } 
    }

    //Vérifier si dans les noms il y a des lettres diacritiques et les convertir si nécessaire en lettre majuscule
    for (q = 0; q < correspondanceLettreMajusculeLettreDiacritiques.length; q++) //BOUCLE permettant de parcourir chaque valeur de la propriété lettresDiacritiques de notre objet 
    // correspondanceLettreMajusculeLettreDiacritiques (tableau de correspondance entre lettreDiacrétiques et l'alphabet en lettre MAJUSCULE) 
    {
      //console.log(correspondanceLettreMajusculeLettreDiacritiques[q].lettresDiacritiques);//Affiche chaque valeur de la propriété lettresDiacritiques de mon objet correspondanceLettreMajusculeLettreDiacritiques
    
      for (r = 0; r < correspondanceLettreMajusculeLettreDiacritiques[q].lettresDiacritiques.length ; r++) //BOUCLE permettant de parcourir dans chaque valeur de la propriété lettresDiacritiques les différentes lettres qui l'a compose
      {
        //Identifier les letttres diacrétiques présentes dans le nom pour les remplacer par une majuscule
        if (etudiantsNew[n].nom[p] === correspondanceLettreMajusculeLettreDiacritiques[q].lettresDiacritiques[r]) 
        {
          let temp;
          temp = etudiantsNew[n].nom[p];//Stocker la lettre diacritique identifiée dans une variable temporaire pour ne pas écraser la donnée initiale
          console.log(`La lettre diacritique ${temp} a été identifié dans le nom ${etudiantsNew[n].nom}`);
          temp = correspondanceLettreMajusculeLettreDiacritiques[q].lettreAlphabetMajuscule;
          console.log(`Après remplacemenet/conversion de la lettre diacritique, on obtient ${temp}`);
          etudiantsNew[n].nom[p] = temp;
        }
      }
    }

    for (k = 0; k < alphabetMajuscule.length; k++) //BOUCLE permettant de parcourir chaque lettre de l'alphabet en MAJUSCULE pour identifier si etudiantsNew[n].nom[p] est une majuscule
    {
      //console.log(alphabetMajuscule[k]);//Affiche chaque lettre de l'alphabet en majuscule
      if (etudiantsNew[n].nom[p] === alphabetMajuscule[k])
      {
        let temp;
        temp = etudiantsNew[n].nom[p];
        etudiantsNew[n].nom[p] = temp;
       
      }
    } 
  }
}
console.log(etudiantsNew);


//----------BONUS---------------
console.log("BONUS");

// Générer plaque immatriculation

//Exo perso variable temporaire
let tableauOne = ["Franck","Dubosck","Alfred"];
let tableauTwo = tableauOne;
console.log(tableauTwo);
tableauTwo[0];
tableauOne[0] = 1;
console.log(tableauOne);