// Permet de définir la position de mon main dans mon arbre et de taguer les éléments enfants qu'il contient
let maPos = document.getElementsByTagName('main')[0];


let monH1 = document.createElement('h1');
    // Positionner monH1 dans main
    maPos.appendChild(monH1);
    // Mettre du texte dans ma balise H1
    monH1.innerHTML= "Filtrage et tri étudiants";

let monH2 = document.createElement('h2');
    maPos.appendChild(monH2)
    // Mettre du texte dans ma balise H2
    monH2.innerHTML= "Étudiants avec note > 15 (triés par ordre alphabétique) :";



// let monButton = document.createElement("button");
//     monButton.setAttribute("type","button");
//     monButton.textContent = "valider";
//     monform.appendChild(monButton);
//     monButton.addEventListener("click", function(event)
//     {
//     event.preventDefault();
//     traiteForm();
//     }
// );

    // Exercice = Créer un tableau d'étudiant avec les donnés de l'exercice 14 avec le DOM 
    // faire une boucle pour les différentes lignes du tableau

    // Création d'une section etudiant
let maSection = document.createElement('section');
    maSection.setAttribute("id","etudiant");
    maPos.appendChild(maSection);

    // Création du tableau
let monTable = document.createElement('table');
    monTable.setAttribute("width","80%");
   
    
    // Positionner le tableau dans maSection
    maSection.appendChild(monTable);

    // Créer des en-têtes de colonne du tableau
    // Schéma de base :
    //     <thead> → variable : monThead
    //         <tr> → variable : monHeadTr
    //            <th scope="col">#</th> → variable : monTh
    //            <th scope="col">Nom</th> 
    //            <th scope="col">Note</th>
    //         </tr>
    //      <thead/>

    //Création des en-têtes du tableau
let monThead = document.createElement('thead');
    monThead.setAttribute("class","bgDarkblue");
    monTable.appendChild(monThead);

let maHeadTr = document.createElement('tr');
    monThead.appendChild(maHeadTr);
    
let monThDiese = document.createElement('th');
    monThDiese.setAttribute("scope","col");
    monThDiese.setAttribute("class","textwhiteLeft");
    maHeadTr.appendChild(monThDiese);
    monThDiese.textContent = "#";

    let monThNom = document.createElement('th');
    monThNom.setAttribute("scope","col");
    monThNom.setAttribute("class","textwhiteLeft");
    maHeadTr.appendChild(monThNom);
    monThNom.textContent = "Nom";

    let monThNote = document.createElement('th');
    monThNote.setAttribute("scope","col");
    monThNote.setAttribute("class","textwhite");
    maHeadTr.appendChild(monThNote);
    monThNote.textContent = "Note";
  

    // Créer des lignes de mon tableau avec les données de mon tableau étudiant : etudiantsSup dans le fichier script.js
    //Schéma de base :

    // tr = 1 ligne
    //    <tbody> → variable : monTbody
    //      <tr> → variable : maBodyTr
    //          3 cellules de données dans la ligne
    //          <td></td> = Position → variable : monTdcolPos
    //          <td></td> = etudiantsSup[i].Nom → variable : monTdcolNom
    //          <td></td> = etudiantsSup[i].Note → variable : monTdcolNote
    //      </tr>
    //     </tbody>

    //  À répéter les éléments tr td tant qu'il y a de nom dans mon tableau étudiant : etudiantsSup

    //Créer les éléments du schéma de base ci dessus puis faire une bloucle pour incrémenté

let monTbody = document.createElement('tbody');
     monTable.appendChild(monTbody);

     // Création de la boucle créant les lignes de mon tableau correspondant à chaque étudiant avec leur note


for (i = 1 ; i < etudiantsSup.length ; i++)
{
   
let maBodyTr = document.createElement('tr');
    // Si ma ligne est impaire alors mettre la ligne en bleu sinon la mettre en gris 
    if (i % 2 === 0)
    {
    maBodyTr.setAttribute("class","bgBlue");
    } else {
    maBodyTr.setAttribute("class","bgGrey");
    }
    monTbody.appendChild( maBodyTr);
    
let monTdcolPos = document.createElement('td');
    maBodyTr.appendChild(monTdcolPos);
    monTdcolPos.textContent = i;

let monTdcolNom = document.createElement('td');
    maBodyTr.appendChild(monTdcolNom);
    monTdcolNom.textContent = etudiantsSup[i].nom;


let monTdcolNote = document.createElement('td');
    maBodyTr.appendChild(monTdcolNote);
    if (etudiantsSup[i].note > 15) {
    monTdcolNote.setAttribute("id","textgreen");
    }
    monTdcolNote.setAttribute("class","textCenter");
    monTdcolNote.textContent = `${etudiantsSup[i].note}/20`;

}

    // Création de la ligne Moyenne des notes dans mon tableau
    //Schéma de base :
    /*
    <tfoot>
        <tr>
        <th scope="row" colspan="2"> "Moyenne des notes"|</td>
        <td>moyenneDesNotesSup</td>
        </tr>    
    </tfoot> 
    */

let tFoot = document.createElement('tfoot');
    tFoot.setAttribute("class","bgGreen");
    monTable.appendChild(tFoot);

let trFoot = document.createElement('tr');
    tFoot.appendChild(trFoot);

let thFoot = document.createElement('th');
    thFoot.setAttribute("scope","row");
    thFoot.setAttribute("colspan","2");
    thFoot.setAttribute("class","textwhiteRight");
    trFoot.appendChild(thFoot);
    thFoot.textContent = "Moyenne des notes";

let tdFoot = document.createElement('td');
    tdFoot.setAttribute("class","");
    trFoot.appendChild(tdFoot);
    tdFoot.textContent = `${moyenneDesNotesSup}/20`;

let monP = document.createElement('p');
    maPos.appendChild(monP);
    monP.textContent = `Nombre d'étudiant : ${etudiantsSup.length}`;


// Rajouter 
// un système de filtre dynamique. 
// un filtre pour les noms qui affiche de a-z ou z-a .
// Un filtre  pour les notes qui affiche par ordre croissant ou décroissant.
// Un slider qui permettra a l'utilisateur d'afficher les notes en fonction d'une valeur donnée.
// un bouton qui nous permet de remettre le tableau dans son état initial.









    

    

    








