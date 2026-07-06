# claude-code-qa-harness

> Framework E2E de référence **Playwright + TypeScript piloté par Claude Code** — la preuve qu'on
> *construit* des systèmes QA autour de l'IA, pas qu'on se contente de l'utiliser.

[![Playwright Tests](https://github.com/EdgeCaseHero/claude-code-qa-harness/actions/workflows/playwright.yml/badge.svg)](https://github.com/EdgeCaseHero/claude-code-qa-harness/actions/workflows/playwright.yml)
[![Rapport Allure](https://img.shields.io/badge/Allure-rapport%20publi%C3%A9-2f5d4f)](https://edgecasehero.github.io/claude-code-qa-harness/)

---

## 1. Problème

Les suites E2E pourrissent : sélecteurs fragiles, `sleep` partout, logique de test mélangée aux
sélecteurs, et une génération de tests lente et artisanale. Résultat : des tests *flaky* que
l'équipe finit par ignorer.

Ce dépôt répond par un **harness opinioné** : Page Object Model strict, fixtures typées, sélecteurs
`data-test` stables, web-first assertions — et surtout des **slash commands Claude Code** qui
industrialisent la génération, la dé-flakification et l'analyse de couverture des tests, dans le
respect automatique des conventions du framework (`CLAUDE.md`).

## 2. Démo

<!-- GIF DÉMO — à insérer : capture d'un `/generate-test` produisant un spec conforme, puis `npm test` au vert.
![Démo](docs/demo.gif)
-->

*(Placeholder — GIF de démonstration à ajouter.)*

📊 **[Rapport Allure du dernier run `main`](https://edgecasehero.github.io/claude-code-qa-harness/)** — publié automatiquement par la CI sur GitHub Pages.

## 3. Architecture

```
claude-code-qa-harness/
├── .claude/
│   ├── epccv.conventions.md     conventions de vérification statique (EPCCV)
│   └── commands/                slash commands : generate-test, fix-flaky, analyze-coverage
├── pages/                       Page Objects (sélecteurs + actions UI encapsulées)
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── tests/                       specs *.spec.ts (orchestration + assertions, zéro action UI directe)
│   ├── auth.spec.ts
│   ├── cart.spec.ts
│   ├── checkout.spec.ts
│   └── inventory.spec.ts
├── fixtures/test-fixtures.ts    injection des Page Objects via test.extend
├── utils/constants.ts           données de test (USERS, CUSTOMER, ROUTES, ITEMS)
├── .github/workflows/           CI GitHub Actions + publication des rapports
├── playwright.config.ts
├── tsconfig.json
├── package.json
└── CLAUDE.md                    source de vérité des conventions
```

**Principe directeur** : les actions UI (`.click`, `.fill`…) vivent dans `pages/`, les assertions
dans `tests/`. Les fixtures relient les deux. Voir [`CLAUDE.md`](./CLAUDE.md).

## 4. Évaluation / métrique

L'objectif mesurable du harness est de réduire le coût de création d'un test conforme.

| Métrique | Avant (artisanal, estimé) | Avec `/generate-test` (mesuré) |
| --- | --- | --- |
| Temps de génération d'un spec POM conforme | ~15–20 min | **52 s** |
| Tests flaky tolérés en CI | — | 0 (web-first only) |

> *Mesure réelle : génération de `tests/inventory.spec.ts` (tri par prix) le 6 juillet 2026 — extension
> du Page Object + spec + typecheck + exécution verte incluse. La référence « artisanale » est une
> estimation pour un spec POM conforme écrit à la main, conventions comprises.*

## 5. Comment lancer

```bash
# Prérequis : Node 24 LTS
npm install                 # résout les dépendances épinglées
npx playwright install      # télécharge les navigateurs
npm test                    # exécute les 6 tests contre saucedemo.com
npm run allure:serve        # rapport Allure interactif
```

Vérification statique (sans réseau) : `npm run typecheck`.

---

> Premier des trois repos du portfolio « Du test à l'ingénierie IA ».
> Itérations futures : intégration MCP (browser/DB/API), sharding CI, multi-navigateurs.
