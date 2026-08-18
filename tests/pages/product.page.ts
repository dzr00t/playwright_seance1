import { Page } from "@playwright/test";
export class productPage {
    page: Page;
    //constructeur
    constructor(page: Page) {

        this.page = page;

    }
    //elements
    elements = {

        btn_add: () => this.page.locator("[data-test='add-to-cart-sauce-labs-backpack']"),
        remove_msg: () => this.page.locator("[data-test='remove-sauce-labs-backpack']"),
        panier: () => this.page.locator("span[data-test='shopping-cart-badge']")

    }
    //les methodes 

    async Clickadd() {
        await this.elements.btn_add().click()
    }
    getRemove_msg() {
        return this.elements.remove_msg();
    }

    getPanier() {
        return this.elements.panier();
    }

} 