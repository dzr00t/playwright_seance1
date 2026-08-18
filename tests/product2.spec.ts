import { test, expect } from '@playwright/test';
import { loginPage } from './pages/login.page';
import { productPage } from './pages/product.page';

let lp: loginPage;
let pg: productPage;

test.beforeEach(async ({ page }) => {
    lp = new loginPage(page);
    pg = new productPage(page);
    await page.goto("https://www.saucedemo.com/");
    await lp.login("standard_user", "secret_sauce")
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
})



test("add cart ", async ({ page }) => {
    await pg.Clickadd();
    await expect(pg.getRemove_msg()).toBeVisible()
    await expect(pg.getPanier()).toHaveText('1')

})


