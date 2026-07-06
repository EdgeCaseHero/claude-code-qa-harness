/**
 * Données de test partagées pour saucedemo.com.
 * Aucune action UI ici — uniquement des constantes.
 */

export const USERS = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  lockedOut: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
} as const;

export const CUSTOMER = {
  firstName: 'Ada',
  lastName: 'Lovelace',
  postalCode: '75001',
} as const;

export const ROUTES = {
  login: '/',
  inventory: '/inventory.html',
  cart: '/cart.html',
  checkoutStepOne: '/checkout-step-one.html',
  checkoutComplete: '/checkout-complete.html',
} as const;

/** Identifiants d'articles saucedemo (suffixe des sélecteurs `add-to-cart-{id}`). */
export const ITEMS = {
  backpack: 'sauce-labs-backpack',
  bikeLight: 'sauce-labs-bike-light',
  boltTshirt: 'sauce-labs-bolt-t-shirt',
} as const;
