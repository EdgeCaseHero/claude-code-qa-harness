---
description: Analyse un test instable et remplace les attentes fragiles par des web-first assertions.
---

Un test est signalé comme instable (flaky). Cible : **$ARGUMENTS**

## Procédure

1. **Localise le test** et lis-le, ainsi que les Page Objects qu'il sollicite.
2. **Identifie les causes de flakiness** — par ordre de fréquence :
   - `page.waitForTimeout(...)` ou tout sleep fixe ;
   - assertions non auto-retentantes (lecture d'un `textContent()` puis `expect` sur la valeur figée) ;
   - sélecteurs positionnels / fragiles (`nth`, XPath, classes CSS volatiles) au lieu de `getByTestId`/`getByRole` ;
   - races sur la navigation (assertion avant que l'URL/élément cible soit prêt).
3. **Corrige** :
   - remplace chaque sleep par une **web-first assertion** qui attend la condition réelle
     (`await expect(locator).toBeVisible()`, `toHaveText`, `toHaveURL`, `toHaveCount`…) ;
   - déplace toute interaction UI manquante dans le Page Object ;
   - préfère `getByTestId` (attribut `data-test`) ou `getByRole`.
4. **Justifie** : pour chaque changement, explique la condition désormais attendue et pourquoi
   elle élimine la course.
5. **Vérifie** : `npm run typecheck` vert ; suggère `npm test -- <fichier>` en répétitions
   (`--repeat-each=5`) pour confirmer la stabilité.

Ne masque jamais une instabilité par une augmentation de timeout : attends la bonne condition.
