import {Page,Locator,expect} from '@playwright/test'

export class LoginPage {
    readonly page: Page;
    readonly login_Page: Locator;
    readonly username: Locator;
    readonly password: Locator;
    readonly remember_me: Locator;
    readonly login_button: Locator;
    readonly logout_button: Locator;
    readonly login_fail: Locator;
    constructor(page:Page){
        this.page=page;
        this.login_Page = page.getByRole('link', { name: 'Log in' });
        this.username = page.getByRole('textbox', { name: 'Email:' });
        this.password = page.getByRole('textbox', { name: 'Password:' });
        this.remember_me = page.getByRole('checkbox', { name: 'Remember me?' });
        this.login_button = page.getByRole('button', { name: 'Log in' });
        this.logout_button = page.getByRole('link', { name: 'Log out' });
        this.login_fail = page.getByText('Login was unsuccessful.');
    }
    async gotoLoginPage(){
        await this.page.goto('https://demowebshop.tricentis.com/');
    }
    async login(user: any, pass: any){
        await expect(this.login_Page).toBeVisible();
        await this.login_Page.click()
        await expect(this.username).toBeVisible();
        await this.username.fill(user);
        await expect(this.password).toBeVisible();
        await this.password.fill(pass);
        await expect(this.remember_me).toBeVisible();
        await this.remember_me.check();
        await expect(this.login_button).toBeVisible();
        await this.login_button.click();
        await expect(this.logout_button).toBeVisible();
    }
    async invalid_Login(user: any, pass: any){
        await expect(this.login_Page).toBeVisible();
        await this.login_Page.click()
        await expect(this.username).toBeVisible();
        await this.username.fill(user);
        await expect(this.password).toBeVisible();
        await this.password.fill(pass);
        await expect(this.remember_me).toBeVisible();
        await this.remember_me.check();
        await expect(this.login_button).toBeVisible();
        await this.login_button.click();
        await expect(this.login_fail).toBeVisible();
        await expect(this.login_Page).toBeVisible();
    }
}