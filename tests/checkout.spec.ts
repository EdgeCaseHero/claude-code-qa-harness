import { test, expect } from '../fixtures/test-fixtures.js';
import { USERS, CUSTOMER, ITEMS, ROUTES } from '../utils/constants.js';

test.describe('Commande', () => {
  test('parcours de commande complet jusqu\'à la confirmation', async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);

    await inventoryPage.addItemToCart(ITEMS.backpack);
    await inventoryPage.openCart();
    await cartPage.checkout();

    await checkoutPage.fillCustomerInfo(
      CUSTOMER.firstName,
      CUSTOMER.lastName,
      CUSTOMER.postalCode,
    );
    await checkoutPage.continue();
    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(page).toHaveURL(new RegExp(`${ROUTES.checkoutComplete}$`));
  });
});
