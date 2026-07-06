import type { Page } from '@playwright/test';

/**
 * Classe de base de tous les Page Objects.
 * Encapsule la `Page` Playwright et expose la navigation commune.
 * Aucune assertion ici : les assertions vivent dans les specs.
 */
export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  /** Navigue vers un chemin relatif au `baseURL` de la config. */
  async goto(path: string): Promise<void> {
    await this.page.goto(path);
  }
}
