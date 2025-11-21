export default class ProductPage {

    get addToCartButtons() {
        return $$(`android=new UiSelector().resourceId("com.androidsample.generalstore:id/productAddCart")`);
    }

    get cartButton() {
        return $(`android=new UiSelector().resourceId("com.androidsample.generalstore:id/appbar_btn_cart")`);
    }

    async addItemtoCartByIndex(index) {
        await driver.pause(1000);

        const items = await this.addToCartButtons;

        if (items.length === 0) {
            throw new Error("❌ No Add to Cart buttons found on product page.");
        }

        if (index >= items.length) {
            throw new Error(`Invalid product index: ${index}. Only ${items.length} items found.`);
        }

        await items[index].click();
    }

    async goToCart() {
        await this.cartButton.waitForDisplayed({ timeout: 10000 });
        await this.cartButton.click();
    }
}
