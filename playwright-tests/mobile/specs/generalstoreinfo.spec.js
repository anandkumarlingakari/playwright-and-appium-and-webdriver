import fs from 'fs';
import path from 'path';

import FormPage from '../pageobjects/FormPage.js';
import ProductPage from '../pageobjects/ProductPage.js';
import CartPage from '../pageobjects/CartPage.js';

let testData;

before(() => {
    const dataPath = path.resolve('./playwright-tests/mobile/testdata/testdata.json');
    testData = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
});

describe('General Store Test', () => {

    it('Should submit form and validate cart', async () => {

        const formPage = new FormPage();
        const productPage = new ProductPage();
        const cartPage = new CartPage();

        await formPage.setName(testData.name);
        await formPage.setGender(testData.gender);
        await formPage.setCountrySelection(testData.country);

        await formPage.submitForm();

        await productPage.addItemtoCartByIndex(0);
        await productPage.addItemtoCartByIndex(1);

        await productPage.goToCart();

        const expected = await cartPage.getProductsSum();
        const displayed = await cartPage.getDisplayedTotalAmount();

        expect(expected).toEqual(displayed);

        await cartPage.checkTerms();
        await cartPage.clickProceed();
    });

});
