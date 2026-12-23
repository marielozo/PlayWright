import { type Page, type Locator } from '@playwright/test';

 

export class MenuLateral {

  readonly botonAbrir: Locator;

  readonly enlaceLogout: Locator;

 

  constructor(readonly page: Page) {

    this.botonAbrir = page.getByRole('button', { name: 'Open Menu' });

    this.enlaceLogout = page.getByRole('link', { name: 'Logout' });

  }

 

  async cerrarSesion() {

    await this.botonAbrir.click();

    await this.enlaceLogout.click();

  }

}