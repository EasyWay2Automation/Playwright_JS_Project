import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/HomePage'
import { RegistrationPage } from '../pages/RegistrationPage'
import { POManager } from '../pages/POManager'

import testData from '../testdata/parabank.json' assert {type: 'json'}

    for(const data of testData){
    test(`Register New User - ${data.username}`, async ({ page }) => {

    const poManager = new POManager(page);
    const homePage = poManager.getHomepage();
    await homePage.invokeApp();
    await homePage.clickOnRegisterLink();

    const registrationPage = poManager.getRegistrationpage();

    await registrationPage.registerNewUser(
    data.firstname,
    data.lastname,
    data.city,
    data.address,
    data.state,
    data.zipcode,
    data.phonenumber,
    data.ssn,
    data.username,
    data.password,
    data.confirmpassword
);

 await page.waitForTimeout(5000)
});

}

