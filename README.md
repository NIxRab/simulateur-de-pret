# Simulateur de Prêt

Un simulateur de prêt immobilier/consommation interactif en HTML/CSS/JavaScript pur. Calcule le tableau d'amortissement mensuel avec capital restant dû, intérêts et mensualités.

## 🎯 Fonctionnalités

- **Calcul en temps réel** : Mise à jour immédiate du tableau à chaque modification
- **Paramètres ajustables** :
  - Montant du capital (€)
  - Durée en années
  - Taux annuel (%)
- **Tableau d'amortissement détaillé** :
  - Période (mois)
  - Capital amorti
  - Intérêts
  - Capital restant dû
  - Mensualité constante
- **Gestion du taux 0%** : Calcul linéaire si taux = 0
- **Interface responsive** : Fonctionnel sur mobile et desktop

## 🪁 Démo

Pouverez `projet.html` dans votre navigateur.

Ou en ligne : https://NIxRab.github.io/simulateur-de-pret/ (si GitHub Pages activé)

## 📁 Structure

```
simulateur-de-pret/
├── projet.html    # Structure HTML + formulaire + tableau
├── projet.css     # Styles minimaux (tableau)
├── projet.js      # Logique de calcul d'amortissement
└── README.md      # Ce fichier
```

## 💡 Formulaire de calcul

La mensualité est calculée selon la formule standard :

```
mensualité = (C × t) / (1 - (1 + t)^(-n))
```

Où :
- **C** = Capital emprunté
- **t** = Taux mensuel = Taux annuel / 100 / 12
- **n** = Nombre total de mensualités = Années × 12

Pour un taux à 0% : `mensualité = Capital / (Années × 12)`

## 🛠️ Utilisation locale

```bash
# Cloner le repo
git clone https://github.com/NIxRab/simulateur-de-pret.git
cd simulateur-de-pret

# Ouvrir dans le navigateur
# Double-clic sur projet.html
# Ou avec un serveur local :
python -m http.server 8000
# Puis http://localhost:8000
```

## 📝 Licence

MIT — Libre d'utilisation, modification et distribution.

---

*Projet éducatif pour comprendre l'amortissement de prêt.*