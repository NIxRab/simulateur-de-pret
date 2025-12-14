let montant_input = document.getElementById('montant');
let annee_input = document.getElementById('annee');
let taux_input = document.getElementById('taux');
let tbody = document.getElementById('tbody');
console.log(tbody);


function calcul(){
    montant = montant_input.value;
    annee = annee_input.value;
    taux = taux_input.value;

    let elemHTML = '';

   let taux_mensuel = (taux / 100) / 12;

    nbr_mois = annee * 12;

     mensualite = (montant * taux_mensuel) / (1 - (1 + taux_mensuel)**(-nbr_mois));

    if (taux == 0) mensualite = montant / (annee * 12); 


    montantRest = montant;

    for (let i = 1; i <= nbr_mois; i++)
        {
        interet = montantRest * taux_mensuel;
        amortissement = mensualite - interet;
        montantRest = montantRest - amortissement;

    if(montantRest < 0) montantRest = 0;

    console.log(montantRest);

    elemHTML += `<tr>
                        <td>${i}</td>
                         <td>${amortissement}</td>
                          <td>${interet}</td>
                           <td>${montantRest}</td>
                            <td>${mensualite}</td>
                            </tr>`
 
        }
        tbody.innerHTML = elemHTML;

    }

let capteur = [montant_input, annee_input, taux_input];

capteur.forEach(detect => {
    detect.addEventListener('input', calcul)
});
calcul();