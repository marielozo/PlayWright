import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

import { Encabezado } from '../Components/Encabezado';

import { MenuLateral } from '../Components/MenuLateral';

export class CarritoPage extends BasePage {
    readonly checkout: Locator;
    constructor(page: Page) {
        super(page, '/cart.html');
        this.checkout = page.getByRole('button', { name: 'checkout' });
    }

    async irACheckout() {
        await this.checkout.click();
    }
}