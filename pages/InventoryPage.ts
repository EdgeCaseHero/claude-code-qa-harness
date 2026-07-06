import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage.js';

/** Page d'inventaire (liste des produits) saucedemo. */
export class InventoryPage extends BasePage {
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly inventoryContainer: Locator;
  readonly burgerMenuButton: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    super(page);
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.inventoryContainer = page.getByTestId('inventory-container');
    this.burgerMenuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.getByTestId('logout-sidebar-link');
  }

  /** Ajoute un article au panier via son identifiant (ex. `sauce-labs-backpack`). */
  async addItemToCart(itemId: string): Promise<void> {
    await this.page.getByTestId(`add-to-cart-${itemId}`).click();
  }

  /** Ouvre le panier. */
  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  /**
   * Déconnecte l'utilisateur.
   * Sur saucedemo, le lien de déconnexion vit dans le menu burger : il faut
   * d'abord ouvrir le menu, sinon le lien n'est pas actionnable.
   */
  async logout(): Promise<void> {
    await this.burgerMenuButton.click();
    await this.logoutLink.click();
  }
}
