describe("Drag and Drop Demo", () => {
    it("should perform drag gesture", async () => {

        console.log("Current Activity:", await driver.getCurrentActivity());
        console.log("Current Package:", await driver.getCurrentPackage());

        await driver.pause(3000);
        await driver.saveScreenshot("./screen.png");

        // Try text selector instead of accessibility ID
        const views = await $('//android.widget.TextView[@text="Views"]');
        await views.click();

        const dragDrop = await $('//android.widget.TextView[@text="Drag and Drop"]');
        await dragDrop.click();

        // Drag element
        const src = await $('id:io.appium.android.apis:id/drag_dot_1');

        await driver.execute("mobile: dragGesture", {
            elementId: src.elementId,
            endX: 600,
            endY: 550
        });
    });
});
