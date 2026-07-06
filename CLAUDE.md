# CLAUDE.md — claude-code-qa-harness

Framework E2E de référence : **Playwright + TypeScript**, piloté par Claude Code.
Cible de test : `https://www.saucedemo.com`. Ce document est la source de vérité des conventions ;
toute génération ou correction de test doit s'y conformer.

## Architecture

```
pages/      Page Objects — encapsulent sélecteurs ET actions UI (.click/.fill…)
tests/      Specs *.spec.ts — orchestrent les Page Objects + portent les assertions
fixtures/   test-fixtures.ts — injecte les Page Objects via test.extend
utils/      constants.ts — données de test (USERS, CUSTOMER, ROUTES, ITEMS)
.claude/    commands/ (slash commands) + epccv.conventions.md
```

## Règle d'or — séparation POM

- **Les actions UI vivent dans `pages/`** : `.click()`, `.fill()`, `.check()`, `.selectOption()`
  sont autorisées **uniquement** dans les Page Objects.
- **Les specs ne touchent jamais l'UI directement** : un test appelle des méthodes de Page Object
  (`loginPage.login(...)`, `inventoryPage.addItemToCart(...)`) — **aucun** `.click()/.fill()` dans `tests/`.
- **Les assertions vivent dans les specs** : les Page Objects ne contiennent aucun `expect`. Ils
  exposent au besoin des `Locator` en getter (ex. `loginPage.errorMessage`) que le test asserte.

## Nommage

- Specs : `tests/<domaine>.spec.ts` (ex. `auth.spec.ts`, `cart.spec.ts`).
- Page Objects : `PascalCase` + suffixe `Page` (ex. `LoginPage.ts`), une classe par fichier, étend `BasePage`.
- Imports : chemins relatifs courts, **jamais** `../../../`. Suffixe `.js` sur les imports locaux (ESM + `moduleResolution: Bundler`).

## Sélecteurs

1. **`getByTestId(...)`** en priorité — l'attribut est configuré sur `data-test` (saucedemo n'utilise
   pas `data-testid`) via `use.testIdAttribute` dans `playwright.config.ts`.
2. **`getByRole(...)`** quand il n'y a pas de `data-test`.
3. En dernier recours seulement, un sélecteur CSS stable. Éviter `nth`, XPath et classes volatiles.

## Anti-flaky

- **Web-first assertions uniquement** : `await expect(locator).toBeVisible()/toHaveText()/toHaveURL()/toHaveCount()`.
  Elles attendent et re-tentent automatiquement.
- **Interdits** : `page.waitForTimeout(...)` et tout sleep fixe. Ne jamais « stabiliser » en augmentant un timeout.
- N'asserte pas sur une valeur lue puis figée — asserte directement sur le `Locator`.

## Imports dans les tests

Les specs importent **uniquement** depuis les fixtures :

```ts
import { test, expect } from '../fixtures/test-fixtures.js';
```

Ne jamais importer `test`/`expect` directement depuis `@playwright/test` dans `tests/`.

## Commandes utiles

- `npm test` — lance la suite (`playwright test`).
- `npm run test:headed` — exécution visible (debug).
- `npm run typecheck` — `tsc --noEmit --skipLibCheck` (verify statique).
- `npm run report` — ouvre le rapport HTML Playwright.
- `npm run allure:serve` — rapport Allure interactif.

## Slash commands

- `/generate-test "<user story>"` — génère un spec POM conforme.
- `/fix-flaky <test>` — remplace les attentes fragiles par des web-first assertions.
- `/analyze-coverage` — liste les parcours saucedemo non couverts.
