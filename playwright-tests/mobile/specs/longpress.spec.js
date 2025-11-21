describe('Custom Adapter long press', () => {

    it('should long press Dog Names', async () => {

        await $('~Views').click();
        await $('~Expandable Lists').click();
        await $('~1. Custom Adapter').click();

        const dogNames = await $(`android=new UiSelector().text("Dog Names")`);

        await driver.execute('mobile: longClickGesture', {
            elementId: await dogNames.elementId,
            duration: 2000
        });

        // FIXED: Use id= to locate Android resource-id
        const title = await $('id=android:id/title');

        await expect(title).toBeDisplayed();
    });

});
