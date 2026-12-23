import { type Page, type Locator } from '@playwright/test';

 

export class Encabezado {

  readonly titulo: Locator;

  readonly carrito: Locator;

  readonly contadorCarrito: Locator;

 

  constructor(readonly page: Page) {

    this.titulo = page.locator('.title');

    this.carrito = page.locator('.shopping_cart_link');

    this.contadorCarrito = page.locator('.shopping_cart_badge');

  }

 

  async irAlCarrito() {

    await this.carrito.click();

  }

}