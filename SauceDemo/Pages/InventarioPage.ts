import { type Page, type Locator } from '@playwright/test';

import { BasePage } from './BasePage';

import { Encabezado } from '../Components/Encabezado';

import { MenuLateral } from '../Components/MenuLateral';

 

export class InventarioPage extends BasePage {

  readonly encabezado: Encabezado;

  readonly menu: MenuLateral;

  readonly productos: Locator;

  readonly orden: Locator;

  readonly precios: Locator;

 

  constructor(page: Page) {

    super(page, '/inventory.html');

    this.encabezado = new Encabezado(page);

    this.menu = new MenuLateral(page);

    this.productos = page.locator('.inventory_item');

    this.orden = page.locator('[data-test="product-sort-container"]');

    this.precios = page.locator('.inventory_item_price');

  }

  async agregarProducto(nombre: string) {

    await this.productos.filter({ hasText: nombre })

      .getByRole('button', { name: 'Add to cart' }).click();

  }

 

  async ordenarPor(opcion: string) {

    await this.orden.selectOption(opcion);

  }

}