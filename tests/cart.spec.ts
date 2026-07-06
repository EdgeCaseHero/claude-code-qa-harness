import { test, expect } from '../fixtures/test-fixtures.js';
import { USERS, ITEMS, ROUTES } from '../utils/constants.js';

test.describe('Panier', () => {
  test('ajouter deux articles met le badge à 2 et liste 2 items', async ({
    loginPage,
    inventoryPage,
    cartPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);

    await inventoryPage.addItemToCart(ITEMS.backpack);
    await inventoryPage.addItemToCart(ITEMS.bikeLight);
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.openCart();
    await expect(cartPage.items).toHaveCount(2);
  });

  test('continuer les achats conserve le badge à 1', async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);

    await inventoryPage.addItemToCart(ITEMS.backpack);
    await inventoryPage.openCart();
    await cartPage.continueShopping();

    await expect(page).toHaveURL(new RegExp(`${ROUTES.inventory}$`));
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });
});
