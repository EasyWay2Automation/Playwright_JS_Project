//import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/HomePage'
import { RegistrationPage } from '../pages/RegistrationPage'
import { POManager } from '../pages/POManager'
import { customtest as test, expect } from '../fixtures/testfixture'

test.describe.serial('Register & Login to Parabank Application', () => {

    test('Register New User', { tag: '@smoke' }, async ({ page, testdataForRegistration }) => {

    const poManager = new POManager(page);
    const homePage = poManager.getHomepage();
    await homePage.invokeApp();
    await homePage.clickOnRegisterLink();

    const registrationPage = poManager.getRegistrationpage();

    await registrationPage.registerNewUser(
    testdataForRegistration.firstname,
    testdataForRegistration.lastname,
    testdataForRegistration.city,
    testdataForRegistration.address,
    testdataForRegistration.state,
    testdataForRegistration.zipcode,
    testdataForRegistration.phonenumber,
    testdataForRegistration.ssn,
    testdataForRegistration.username,
    testdataForRegistration.password,
    testdataForRegistration.confirmpassword
);

 await page.waitForTimeout(5000)
});

test('Login to Application', { tag: ['@smoke', '@regression'] }, async ({ page, testdataForRegistration }) => {
    const poManager = new POManager(page);
    const homePage = poManager.getHomepage();
    const loginPage = poManager.getLoginpage();
    await homePage.invokeApp();

    await loginPage.loginToApplication(testdataForRegistration.username, testdataForRegistration.password);
    await page.waitForTimeout(5000)
    //expect(page).toHaveURL();

});

});
