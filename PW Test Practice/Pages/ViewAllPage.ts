import {Page,Locator,expect} from '@playwright/test'

export class ViewAllPage {
    readonly page: Page;
    readonly Books_Page: Locator;
    readonly Computers_Page: Locator;
    readonly Electronics_Page: Locator;
    readonly Shoes_Page: Locator;
    readonly Downloads_Page: Locator;
    readonly Jewelry_Page: Locator;
    readonly Gift_Cards_Page: Locator;
    readonly Books_Page_title: Locator;
    readonly Computers_Page_title: Locator;
    readonly Electronics_Page_title: Locator;
    readonly Shoes_Page_title: Locator;
    readonly Downloads_Page_title: Locator;
    readonly Jewelry_Page_title: Locator;
    readonly Gift_Cards_Page_title: Locator;

    
    constructor(page:Page){
        this.page=page;
        this.Books_Page = page.getByRole('link', { name: 'Books' }).first();
        this.Computers_Page = page.getByRole('link', { name: 'Computers' }).first();
        this.Electronics_Page = page.getByRole('link', { name: 'Electronics' }).first();
        this.Shoes_Page = page.getByRole('link', { name: 'Apparel & Shoes' }).first();
        this.Downloads_Page = page.getByRole('link', { name: 'Digital downloads' }).first();
        this.Jewelry_Page = page.getByRole('link', { name: 'Jewelry' }).first();
        this.Gift_Cards_Page = page.getByRole('link', { name: 'Gift Cards' }).first();
        this.Books_Page_title = page.getByRole('heading', { name: 'Books' });
        this.Computers_Page_title = page.getByRole('heading', { name: 'Computers' });
        this.Electronics_Page_title = page.getByRole('heading', { name: 'Electronics' });
        this.Shoes_Page_title = page.getByRole('heading', { name: 'Apparel & Shoes' });
        this.Downloads_Page_title = page.getByRole('heading', { name: 'Digital downloads' });
        this.Jewelry_Page_title = page.getByRole('heading', { name: 'Jewelry', exact: true });
        this.Gift_Cards_Page_title = page.getByRole('heading', { name: 'Gift Cards' });
        
    }
    async gotoLoginPage(){
        await this.page.goto('https://demowebshop.tricentis.com/');
    }
    async gotoBooksPage(){
        await this.Books_Page.click();
        await expect(this.Books_Page_title).toBeVisible();
    }
    async gotoComputerPage(){
        await this.Computers_Page.click();
        await expect(this.Computers_Page_title).toBeVisible();
    }
    async gotoElectronicsPage(){
        await this.Electronics_Page.click();
        await expect(this.Electronics_Page_title).toBeVisible();
    }
    async gotoShoesPage(){
        await this.Shoes_Page.click();
        await expect(this.Shoes_Page_title).toBeVisible();
    }
    async gotoDownloadsPage(){
        await this.Downloads_Page.click();
        await expect(this.Downloads_Page_title).toBeVisible();
    }
    async gotoJewelryPage(){
        await this.Jewelry_Page.click();
        await expect(this.Jewelry_Page_title).toBeVisible();
    }
    async gotoGiftCardsPage(){
        await this.Gift_Cards_Page.click();
        await expect(this.Gift_Cards_Page_title).toBeVisible();
    }

}