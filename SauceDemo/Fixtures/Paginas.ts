import { test as base } from '@playwright/test';

import { LoginPage } from '../Pages/LoginPage';

import { InventarioPage } from '../Pages/InventarioPage';

import { CarritoPage } from '../Pages/CarritoPage';

import { CheckoutPage } from '../Pages/CheckoutPage';



type Paginas = {

  loginPage: LoginPage;

  inventarioPage: InventarioPage;

  carritoPage: CarritoPage;

  checkoutPage: CheckoutPage;

};



export const test = base.extend<Paginas>({

  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },

  inventarioPage: async ({ page }, use) => { await use(new InventarioPage(page)); },

  carritoPage: async ({ page }, use) => { await use(new CarritoPage(page)); },

  checkoutPage: async ({page}, use)=> {await use(new CheckoutPage(page));}

});



export { expect } from '@playwright/test';