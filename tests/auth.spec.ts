import { test, expect } from '../fixtures/test-fixtures.js';
import { USERS, ROUTES } from '../utils/constants.js';

test.describe('Authentification', () => {
  test('login standard puis logout revient à la page de connexion', async ({
    page,
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);

    await expect(page).toHaveURL(new RegExp(`${ROUTES.inventory}$`));
    await expect(inventoryPage.inventoryContainer).toBeVisible();

    await inventoryPage.logout();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('login locked_out_user affiche une erreur de verrouillage', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(USERS.lockedOut.username, USERS.lockedOut.password);

    await expect(loginPage.errorMessage).toContainText('locked out');
  });
});
