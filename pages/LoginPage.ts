import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { ROUTES } from '../utils/constants.js';

/** Page de connexion saucedemo. */
export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByTestId('username');
    this.passwordInput = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.errorMessage = page.getByTestId('error');
  }

  /** Ouvre la page de connexion. */
  async goto(): Promise<void> {
    await super.goto(ROUTES.login);
  }

  /** Saisit les identifiants et soumet le formulaire. */
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
