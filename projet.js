'use strict';
const form = document.getElementById('simulation');
const champs = ['montant', 'annee', 'taux'].map(id => document.getElementById(id));
const tbody = document.getElementById('tbody');
const erreur = document.getElementById('erreur');
const resultats = document.getElementById('resultats');
const format = new Intl.NumberFormat('fr-FR', {style:'currency', currency:'EUR'});
const euros = centimes => format.format(centimes / 100);
let simulation = null;
function actualiser() {
  try {
    if (!form.checkValidity()) throw new RangeError('Vérifiez les valeurs saisies (capital, durée entière et taux positif ou nul).');
    simulation = calculerPret(...champs.map(champ => champ.valueAsNumber));
    const fragment = document.createDocumentFragment();
    for (const ligne of simulation.lignes) {
      const tr = document.createElement('tr');
      for (const valeur of [ligne.mois, ...['amorti','interet','restant','mensualite'].map(cle => euros(ligne[cle]))]) {
        const td = document.createElement('td');
        td.textContent = valeur;
        tr.append(td);
      }
      fragment.append(tr);
    }
    tbody.replaceChildren(fragment);
    for (const cle of ['mensualite','interets','total']) document.getElementById(cle).textContent = euros(simulation[cle]);
    erreur.textContent = '';
    resultats.hidden = false;
  } catch (e) {
    simulation = null;
    tbody.replaceChildren();
    resultats.hidden = true;
    erreur.textContent = e instanceof RangeError ? e.message : 'Le calcul a échoué.';
  }
}
form.addEventListener('input', actualiser);
form.addEventListener('submit', event => { event.preventDefault(); actualiser(); });
form.addEventListener('reset', () => setTimeout(actualiser, 0));
document.getElementById('export').addEventListener('click', () => {
  if (!simulation) return;
  const decimal = v => (v / 100).toFixed(2).replace('.', ',');
  const csv = ['Mois;Capital amorti (EUR);Intérêts (EUR);Capital restant dû (EUR);Mensualité (EUR)',
    ...simulation.lignes.map(l => [l.mois, ...['amorti','interet','restant','mensualite'].map(c => decimal(l[c]))].join(';'))].join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF', csv], {type:'text/csv;charset=utf-8'}));
  const lien = document.createElement('a');
  lien.href = url; lien.download = 'amortissement.csv'; lien.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
actualiser();
