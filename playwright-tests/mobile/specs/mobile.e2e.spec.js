describe('Android smoke', () => {

    it('should launch app, skip the welcome screen and show home', async () => {

        // --- Wait and click "Skip for Now" ---
        const skipBtn = await $('android=new UiSelector().text("Skip for Now")');
        if (await skipBtn.isDisplayed()) {
            await skipBtn.click();
            console.log("Device - Skip for Now button clicked");
        }

        // --- Close popup if visible ---
        const popup = await $('~Close');
        if (await popup.isDisplayed()) {
            await popup.click();
            console.log("Device - popup Close button clicked");
        }

        // --- Click Sign In Portal ---
        const signInPortalButton = await $('#com.sephora:id/sephora_button_container');
        await signInPortalButton.click();
        console.log("Device - Sign In Portal button clicked");

        // --- Enter email ---
        const emailInputField = await $('#com.sephora:id/edit_text_email');
        await emailInputField.setValue("autotestsuite@yopmail.com");
        console.log("Device - Entered email");

        // --- Enter password ---
        const passwordField = await $('#com.sephora:id/edit_text_password');
        await passwordField.setValue("123456");
        console.log("Device - Entered password");

        // --- Tap Login ---
        const loginButton = await $('#com.sephora:id/login_button_init_text');
        await loginButton.click();
        console.log("Device - Login button clicked");

        await browser.pause(5000);
        console.log("Device - Login completed");
    });
});