import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {

    await page.goto("https://www.saucedemo.com/")

})


test('login', async ({ page }) => {


    //rempmlir le username avec un qui est valide 
    await page.locator("#user-name").fill("standard_user")

    //rempmlir le password  
    await page.locator("input[name='password']").fill("secret_sauce")

    // se connecter 
    await page.locator("[data-test='login-button']").click()


    // VERIfiER LURL assertion
    // await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    // selectionner un objet 

    await page.locator("[data-test='add-to-cart-sauce-labs-backpack']").click()
    await expect(page.locator("[data-test='remove-sauce-labs-backpack']")).toBeVisible()
    await expect(page.locator("span[data-test='shopping-cart-badge']")).toHaveText('1')


});

