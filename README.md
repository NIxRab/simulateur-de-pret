# Simulateur de prêt

Simulateur éducatif de prêt à taux fixe, en HTML, CSS et JavaScript natifs, sans dépendance ni serveur applicatif (projet académique)

## Fonctionnalités

- Calcul instantané des mensualités, intérêts et total remboursé.
- Tableau d'amortissement mensuel et export CSV compatible avec les tableurs francophones.
- Validation des entrées, gestion du taux nul et arrondi au centime.
- Interface responsive, libellés accessibles et réinitialisation.
- Aucune donnée transmise à un serveur par le simulateur.

## Démarrage

Ouvrir `index.html` dans un navigateur ou lancer `python -m http.server 8000` depuis le dépôt, puis ouvrir http://localhost:8000.

Démo GitHub Pages (si activée) : https://nixrab.github.io/simulateur-de-pret/

## Calcul

Pour un capital C, un taux nominal mensuel r = taux annuel / 1200 et n = années × 12 :

`M = C × r / (1 - (1 + r)^(-n))`

À taux nul, M = C / n. Les intérêts et le capital amorti sont calculés en centimes, avec ajustement de la dernière échéance. Pour des montants très faibles, les arrondis peuvent réduire le nombre d'échéances ou produire une dernière échéance plus importante.

Limites : capital de 1 à 100 000 000 €, durée entière de 1 à 50 ans, taux nominal annuel de 0 à 100 %. Estimation hors assurance, frais, TAEG et variations de taux ; ce n'est pas une offre de crédit.

## Organisation

- `index.html` : interface principale.
- `projet.html` : redirection de l'ancienne adresse.
- `projet.css` : styles.
- `calcul.js` : moteur de calcul indépendant du DOM.
- `projet.js` : interactions et export.
- `tests/calcul.test.js` : tests unitaires.

## Tests

Avec Node.js 22 ou supérieur : `node --test`. Aucun paquet à installer.

## Licence

Le README d'origine indique MIT. Voir le fichier LICENSE.
