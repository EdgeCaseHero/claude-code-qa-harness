import { test, expect } from '../fixtures/test-fixtures.js';
import { USERS } from '../utils/constants.js';

test.describe('Inventaire', () => {
  test('trier par prix croissant affiche le produit le moins cher en premier', async ({
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);

    await inventoryPage.sortBy('lohi');

    await expect(inventoryPage.itemPrices.first()).toHaveText('$7.99');
    await expect(inventoryPage.itemNames.first()).toHaveText('Sauce Labs Onesie');
  });
});
