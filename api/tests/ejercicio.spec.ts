import { test, expect } from '../fixtures/api';
import { leerJson } from '../utils/datos';
import { validarEsquema } from '../utils/esquema';
import { recetaSchema } from '../schemas/receta.schema';

type Producto = { caso: string; id: number; status: number; title?: string };
const productos: Producto[] = leerJson('recipes.json');

test.describe('Ejercicio API con Playwright', () => {
    for (const p of productos) {
        test(`${p.caso}: id ${p.id} responde ${p.status}`, async ({ request }) => {
            const respuesta = await request.get(`/recipes/${p.id}`);

            expect(respuesta.status()).toBe(p.status);
            const body = await respuesta.json();
            if (p.status === 200) {
                expect(body.name).toBe(p.title);
                expect.soft(validarEsquema(recetaSchema, p), `producto ${p.id}`).toBe('');
            } else {
                expect(body.message).toBe(`Recipe with id '${p.id}' not found`);
            }
        });
    }

    test('apiAutenticada', async ({ apiAutenticada }) => {
        const respuesta = await apiAutenticada.get('/auth/me');

        expect(respuesta.status()).toBe(200);
        expect((await respuesta.json()).username).toBe(process.env.API_USUARIO);
    });
});