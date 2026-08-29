import {Page,Locator,expect} from '@playwright/test'

export class AddToCart {
    readonly page: Page;
    readonly Book_img: Locator;
    readonly AddtoCart: Locator;
    readonly Shopping_Cart_Bef: Locator;
    readonly Terms: Locator;
    readonly Checkout: Locator;
    readonly Continue: Locator;
    readonly Confirm: Locator;
    readonly OrderNumber: Locator;
    readonly Shopping_Cart_Aft: Locator;


    constructor(page:Page){
        this.page=page;
        this.Book_img = page.getByRole('link', { name: 'Picture of Computing and' });
        this.AddtoCart = page.getByRole('button', { name: 'Add to cart' }).first();
        this.Shopping_Cart_Bef = page.getByRole('link', { name: 'Shopping cart (1)' });
        this.Terms = page.locator('#termsofservice');
        this.Checkout = page.getByRole('button', { name: 'Checkout' });
        this.Continue = page.getByRole('button', { name: 'Continue' });
        this.Confirm = page.getByRole('button', { name: 'Confirm' });
        this.OrderNumber = page.getByText('Order number:');
        this.Shopping_Cart_Aft = page.getByRole('link', { name: 'Shopping cart (0)' });

    }
    async gotoLoginPage(){
        await this.page.goto('https://demowebshop.tricentis.com/');
    }
    async addBookToCart(){
        await expect(this.Book_img).toBeVisible();
        await this.AddtoCart.click();
        await expect(this.Shopping_Cart_Bef).toBeVisible();
        await this.Shopping_Cart_Bef.click();
        await this.Terms.check();
        await this.Checkout.click();
        await this.Continue.click();
        await this.page.waitForTimeout(3000);
        await this.Continue.click();
        await this.page.waitForTimeout(3000);
        await this.Continue.click();
        await this.page.waitForTimeout(3000);
        await this.Continue.click();
        await this.page.waitForTimeout(3000);
        await this.Continue.click();
        await this.Confirm.click();
        await expect(this.OrderNumber).toBeVisible();
        await this.Continue.click();
        await expect(this.Shopping_Cart_Aft).toBeVisible();
    }

}