export default class FormPage {

    get nameField() {
        return $(`android=new UiSelector().resourceId("com.androidsample.generalstore:id/nameField")`);
    }

    get genderOption() {
        return $(`android=new UiSelector().resourceId("com.androidsample.generalstore:id/radioFemale")`);
    }

    get countryDropdown() {
        return $(`android=new UiSelector().resourceId("com.androidsample.generalstore:id/spinnerCountry")`);
    }

    get submitBtn() {
        return $(`android=new UiSelector().resourceId("com.androidsample.generalstore:id/btnLetsShop")`);
    }

    async setName(name) {
        await this.nameField.waitForDisplayed({ timeout: 10000 });
        await this.nameField.clearValue();
        await this.nameField.setValue(name);
    }

    async setGender(gender) {
        await this.genderOption.waitForDisplayed({ timeout: 5000 });
        await this.genderOption.click();
    }

    async setCountrySelection(country) {
        await this.countryDropdown.waitForDisplayed({ timeout: 5000 });
        await this.countryDropdown.click();
        await $(`android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(text("${country}"))`).click();
    }

    async submitForm() {
        await this.submitBtn.waitForDisplayed({ timeout: 5000 });
        await this.submitBtn.click();
    }
}
