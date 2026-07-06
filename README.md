# claude-code-qa-harness

> Framework E2E de référence **Playwright + TypeScript piloté par Claude Code** — la preuve qu'on
> *construit* des systèmes QA autour de l'IA, pas qu'on se contente de l'utiliser.

<!-- BADGE CI — à remplacer une fois le repo poussé sur GitHub :
[![Playwright Tests](https://github.com/<org>/<repo>/actions/workflows/playwright.yml/badge.svg)](https://github.com/<org>/<repo>/actions/workflows/playwright.yml)
-->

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

*(Placeholder — GIF de démonstration à ajouter une fois le repo public.)*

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
│   └── checkout.spec.ts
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

| Métrique | Avant (artisanal) | Avec `/generate-test` |
| --- | --- | --- |
| Temps de génération d'un spec POM conforme | ~X min | ~Y s |
| Tests flaky tolérés en CI | — | 0 (web-first only) |

> *X / Y sont des placeholders — à renseigner après mesure sur l'équipe.*

## 5. Comment lancer

```bash
# Prérequis : Node 24 LTS
npm install                 # résout les dépendances épinglées
npx playwright install      # télécharge les navigateurs
npm test                    # exécute les 5 tests contre saucedemo.com
npm run allure:serve        # rapport Allure interactif
```

Vérification statique (sans réseau) : `npm run typecheck`.

---

> Premier des trois repos du portfolio « Du test à l'ingénierie IA ».
> Itérations futures : intégration MCP (browser/DB/API), sharding CI, multi-navigateurs.
