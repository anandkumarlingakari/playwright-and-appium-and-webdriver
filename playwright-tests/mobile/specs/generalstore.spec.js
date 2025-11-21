describe("General Store Flow", () => {

    it("should add products to cart and proceed", async () => {

        // Set Implicit Wait
        await driver.setTimeout({ implicit: 30000 });

        // Country dropdown
        await $("id=android:id/text1").click();

        // Scroll to Denmark
        const denmark = await $(
            'android=new UiScrollable(new UiSelector()).scrollIntoView(text("Denmark"));'
        );
        await denmark.click();

        // Enter name
        await $("id=com.androidsample.generalstore:id/nameField").setValue("Anand");

        // Select male
        await $("id=com.androidsample.generalstore:id/radioMale").click();

        // Let's Shop
        await $("id=com.androidsample.generalstore:id/btnLetsShop").click();

        // Scroll to Jordan 6 Rings
        await $(
            'android=new UiScrollable(new UiSelector()).scrollIntoView(text("Jordan 6 Rings"));'
        );

        // Add first product
        const addButtons = await $$(
            '//android.widget.TextView[@resource-id="com.androidsample.generalstore:id/productAddCart"]'
        );

        await addButtons[0].click();
        await addButtons[1].click();

        // Go to cart
        await $("id=com.androidsample.generalstore:id/appbar_btn_cart").click();

        // Accept checkbox
        await $("android.widget.CheckBox").click();

        // Proceed
        await $("id=com.androidsample.generalstore:id/btnProceed").click();

        await driver.pause(7000);
    });
});
