import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage.js';

/** Tunnel de commande saucedemo (informations + récapitulatif + confirmation). */
export class CheckoutPage extends BasePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.finishButton = page.getByTestId('finish');
    this.completeHeader = page.getByTestId('complete-header');
  }

  /** Renseigne les informations client de l'étape 1. */
  async fillCustomerInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  /** Passe de l'étape informations au récapitulatif. */
  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  /** Valide la commande. */
  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}
