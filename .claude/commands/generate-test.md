---
description: Génère un spec Playwright conforme au POM du framework à partir d'une user story.
---

Tu es l'ingénieur QA de référence de ce framework. À partir de la user story fournie en argument :

**User story :** $ARGUMENTS

## Procédure

1. **Lis `CLAUDE.md`** pour t'imprégner des conventions (nommage, POM, sélecteurs, anti-flaky).
2. **Cartographie le parcours** : décompose la story en étapes utilisateur, puis en assertions vérifiables.
3. **Réutilise les Page Objects existants** dans `pages/`. Si une action ou un sélecteur manque,
   ajoute-le AU PAGE OBJECT concerné (jamais dans le test) — sélecteurs via `getByTestId` (attribut
   `data-test`) ou `getByRole`.
4. **Écris le spec** dans `tests/<domaine>.spec.ts` :
   - importe `test` et `expect` depuis `../fixtures/test-fixtures.js` (jamais `@playwright/test`) ;
   - utilise les fixtures injectées (`loginPage`, `inventoryPage`, …) ;
   - AUCUN `.click()/.fill()/.check()/.selectOption()` direct dans le test — ces actions
     passent par des méthodes de Page Object ;
   - au moins une assertion `expect` web-first (`toBeVisible`, `toHaveText`, `toHaveURL`…),
     jamais de `waitForTimeout` ni de sleep fixe ;
   - données de test depuis `utils/constants.ts`.
5. **Vérifie** : `npm run typecheck` doit rester vert.

Présente le diff et explique les choix de sélecteurs et d'assertions.
