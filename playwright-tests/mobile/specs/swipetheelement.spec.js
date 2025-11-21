describe('Swipe Test', () => {
    it('should swipe the gallery images', async () => {

        // Click Views
        await $('~Views').click();

        // Click Gallery
        await $('~Gallery').click();

        // Click 1. Photos
        await $('~1. Photos').click();

        // Select image instance(1)
        const img1 = await $('android=new UiSelector().className("android.widget.ImageView").instance(1)');

        // Swipe LEFT
        await driver.execute('mobile: swipeGesture', {
            elementId: img1.elementId,
            direction: 'left',
            percent: 0.75
        });

        // Select image instance(2)
        const img2 = await $('android=new UiSelector().className("android.widget.ImageView").instance(2)');

        // Swipe RIGHT
        await driver.execute('mobile: swipeGesture', {
            elementId: img2.elementId,
            direction: 'right',
            percent: 0.75
        });

    });
});
