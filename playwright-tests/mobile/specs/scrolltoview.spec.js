describe('Scroll Test', () => {
    it('should scroll to WebView element', async () => {

        await $('~Views').click();

        await $('android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().text("WebView"))');

        await $('~WebView').click();
    });
});
