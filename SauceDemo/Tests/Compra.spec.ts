import * as fs from 'fs';
import * as path from 'path';
import { test, expect } from '../Fixtures/Paginas';

type DatosCompra = {
  productos: string[];
  checkout: {
    nombre: string;
    apellido: string;
    codigoPostal: string;
  };
  mensajeCompra: string;
};

const rutaDatos = path.join(__dirname, 'data', 'compra.json');
const datosCompra: DatosCompra = JSON.parse(fs.readFileSync(rutaDatos, 'utf-8'));

test('compra', async ({ loginPage, inventarioPage, carritoPage, checkoutPage }) => {
  await loginPage.abrir();

  await loginPage.iniciarSesion(process.env.USUARIO!, process.env.CLAVE!);

  for (const producto of datosCompra.productos) {
    await inventarioPage.agregarProducto(producto);
  }
  await expect(inventarioPage.encabezado.contadorCarrito).toHaveText(String(datosCompra.productos.length));

  await inventarioPage.encabezado.irAlCarrito();
  await expect(inventarioPage.page).toHaveURL(/.*cart.html/);
  await carritoPage.irACheckout();
  await expect(carritoPage.page).toHaveURL(/.*checkout-step-one.html/);
  await checkoutPage.completarCheckout(
    datosCompra.checkout.nombre,
    datosCompra.checkout.apellido,
    datosCompra.checkout.codigoPostal,
  );
  await checkoutPage.finalizarCompra();

  await expect(checkoutPage.mensajeCompra).toHaveText(datosCompra.mensajeCompra);
});

test('compra completa de dos productos', async ({ loginPage, inventarioPage, carritoPage, checkoutPage }) => {
  await loginPage.abrir();

  await loginPage.iniciarSesion(process.env.USUARIO!, process.env.CLAVE!);

  for (const producto of datosCompra.productos) {
    await inventarioPage.agregarProducto(producto);
  }
  await expect(inventarioPage.encabezado.contadorCarrito).toHaveText(String(datosCompra.productos.length));

  await inventarioPage.encabezado.irAlCarrito();
  await expect(inventarioPage.page).toHaveURL(/.*cart.html/);
  await carritoPage.irACheckout();
  await expect(carritoPage.page).toHaveURL(/.*checkout-step-one.html/);
  await checkoutPage.completarCheckout(
    datosCompra.checkout.nombre,
    datosCompra.checkout.apellido,
    datosCompra.checkout.codigoPostal,
  );
  await checkoutPage.finalizarCompra();

  await expect(checkoutPage.mensajeCompra).toHaveText(datosCompra.mensajeCompra);
});