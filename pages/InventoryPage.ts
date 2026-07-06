import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage.js';

/** Options du menu de tri saucedemo (valeurs du `<select>`). */
export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

/** Page d'inventaire (liste des produits) saucedemo. */
export class InventoryPage extends BasePage {
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly inventoryContainer: Locator;
  readonly burgerMenuButton: Locator;
  readonly logoutLink: Locator;
  readonly sortSelect: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;

  constructor(page: Page) {
    super(page);
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.inventoryContainer = page.getByTestId('inventory-container');
    this.burgerMenuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.getByTestId('logout-sidebar-link');
    this.sortSelect = page.getByTestId('product-sort-container');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
  }

  /** Ajoute un article au panier via son identifiant (ex. `sauce-labs-backpack`). */
  async addItemToCart(itemId: string): Promise<void> {
    await this.page.getByTestId(`add-to-cart-${itemId}`).click();
  }

  /** Ouvre le panier. */
  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  /** Trie la liste des produits via le menu déroulant. */
  async sortBy(option: SortOption): Promise<void> {
    await this.sortSelect.selectOption(option);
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
