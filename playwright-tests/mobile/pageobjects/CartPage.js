export default class CartPage {

    // Price elements of each product
    get products() {
        return $$("id=com.androidsample.generalstore:id/productPrice");
    }

    // The displayed total amount
    get totalAmount() {
        return $("id=com.androidsample.generalstore:id/totalAmountLbl");
    }

    // Terms button
    get termsButton() {
        return $("id=com.androidsample.generalstore:id/termsButton");
    }

    // OK button on modal
    get okButton() {
        return $("id=android:id/button1");
    }

    // Proceed button
    get proceedButton() {
        return $("id=com.androidsample.generalstore:id/btnProceed");
    }

    /**
     * Sum all product prices in the cart
     */
    async getProductsSum() {
        await browser.pause(1000); // let the UI settle

        const prices = await this.products.map(async (product) => {
            const priceText = await product.getText();     // ex: "$ 160.97"
            const clean = priceText.replace(/[^0-9.]/g, ""); // keep only numbers
            return parseFloat(clean);
        });

        const sum = (await Promise.all(prices))
            .reduce((acc, val) => acc + val, 0);

        return sum;
    }

    /**
     * Returns the displayed total amount on the screen
     */
    async getDisplayedTotalAmount() {
        const text = await this.totalAmount.getText();  // ex: "Total: $ 280.97"
        const clean = text.replace(/[^0-9.]/g, "");
        return parseFloat(clean); 
    }

    /**
     * Long press terms button → click OK on popup
     */
    async checkTerms() {

        const terms = await this.termsButton;
        await terms.waitForDisplayed({ timeout: 5000 });

        // Long press using W3C Actions API (Appium v2 compatible)
        await driver.performActions([
            {
                type: "pointer",
                id: "finger1",
                parameters: { pointerType: "touch" },
                actions: [
                    { type: "pointerMove", duration: 0, origin: terms, x: 0, y: 0 },
                    { type: "pointerDown", button: 0 },
                    { type: "pause", duration: 2000 },  // hold for 2 sec
                    { type: "pointerUp", button: 0 }
                ]
            }
        ]);

        await driver.releaseActions();

        // Wait for the dialog OK button
        const ok = await this.okButton;
        await ok.waitForDisplayed({ timeout: 5000 });
        await ok.click();
    }

    /**
     * Click the proceed button
     */
    async clickProceed() {
        const proceed = await this.proceedButton;
        await proceed.waitForDisplayed({ timeout: 5000 });
        await proceed.click();
    }
}
