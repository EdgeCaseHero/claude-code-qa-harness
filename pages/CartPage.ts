import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage.js';

/** Page panier saucedemo. */
export class CartPage extends BasePage {
  readonly cartBadge: Locator;
  readonly items: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.items = page.locator('.cart_item');
    this.checkoutButton = page.getByTestId('checkout');
    this.continueShoppingButton = page.getByTestId('continue-shopping');
  }

  /** Démarre le tunnel de commande. */
  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  /** Retourne à l'inventaire en conservant le panier. */
  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }
}
