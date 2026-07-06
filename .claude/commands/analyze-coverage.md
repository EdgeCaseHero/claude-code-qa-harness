---
description: Liste les parcours saucedemo non couverts par les specs existantes et propose les tests manquants.
---

Analyse la couverture E2E actuelle face aux parcours offerts par saucedemo.com.

## Procédure

1. **Inventorie l'existant** : lis tous les fichiers `tests/*.spec.ts` et résume, pour chacun,
   le parcours et les assertions couverts.
2. **Cartographie les parcours saucedemo** (référentiel attendu) :
   - Authentification : standard, locked_out, problem_user, performance_glitch_user, identifiants invalides, champs vides ;
   - Inventaire : tris (nom A-Z/Z-A, prix bas/haut), détail produit, ajout/retrait depuis la liste et le détail ;
   - Panier : badge, retrait d'article, persistance ;
   - Commande : champs obligatoires manquants (erreurs étape 1), récapitulatif (totaux, taxe), annulation, confirmation ;
   - Session/navigation : logout, accès direct à une URL protégée sans session, reset app state.
3. **Calcule l'écart** : présente un tableau `Parcours | Couvert (oui/non) | Spec` listant explicitement
   les trous.
4. **Priorise** : classe les parcours non couverts par risque/valeur (cas négatifs et tunnel de paiement d'abord).
5. **Propose** : pour les 3 manques prioritaires, esquisse le titre du test, les étapes POM et l'assertion clé.
   Ne génère pas le code ici — suggère `/generate-test "<user story>"` pour chacun.
