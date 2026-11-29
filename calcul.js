'use strict';
// Montants en centimes pour préserver la cohérence du tableau affiché.
function calculerPret(capital, annees, taux) {
  if (!Number.isFinite(capital) || capital < 1 || capital > 100000000 ||
      !Number.isInteger(annees) || annees < 1 || annees > 50 ||
      !Number.isFinite(taux) || taux < 0 || taux > 100) {
    throw new RangeError('Saisissez un capital entre 1 et 100 000 000 €, une durée entière de 1 à 50 ans et un taux de 0 à 100 %.');
  }
  const initial = Math.round(capital * 100);
  const n = annees * 12;
  const r = taux / 1200;
  const mensualite = Math.round(r === 0 ? initial / n :
    initial * r / -Math.expm1(-n * Math.log1p(r)));
  let restant = initial;
  let interets = 0;
  const lignes = [];
  for (let mois = 1; mois <= n && restant > 0; mois++) {
    const interet = Math.round(restant * r);
    // Ajustement de la dernière échéance pour solder exactement le capital.
    const amorti = mois === n ? restant : Math.min(restant, Math.max(0, mensualite - interet));
    restant -= amorti;
    interets += interet;
    lignes.push({ mois, amorti, interet, restant, mensualite: amorti + interet });
  }
  return { mensualite, interets, total: initial + interets, lignes };
}
if (typeof module !== 'undefined') module.exports = { calculerPret };
