import { type Page, type Locator } from '@playwright/test';

import { BasePage } from './BasePage';

import { Encabezado } from '../Components/Encabezado';

import { MenuLateral } from '../Components/MenuLateral';

export class CheckoutPage extends BasePage {

    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly postalCode: Locator;
    readonly continue: Locator;
    readonly finish: Locator;
    readonly mensajeCompra: Locator;

    constructor(page: Page){
        super(page, '/checkout-step-one.html');
        this.firstName = page.getByPlaceholder('First Name');
        this.lastName = page.getByPlaceholder('Last Name');
        this.postalCode = page.getByPlaceholder('Zip/Postal Code');
        this.continue = page.getByRole('button', { name: 'Continue' });
        this.finish = page.getByRole('button', { name: 'Finish' });
        this.mensajeCompra = page.getByText('Thank you for your order!');
    }

    async completarCheckout(nombre: string, apellido: string, codigoPostal: string){
        await this.firstName.fill(nombre);
        await this.lastName.fill(apellido);
        await this.postalCode.fill(codigoPostal);
        await this.continue.click();
    }

    async finalizarCompra(){
        await this.finish.click();
    }
}