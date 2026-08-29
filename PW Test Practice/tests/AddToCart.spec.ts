import {test} from '@playwright/test'
import { LoginPage } from '../Pages/LoginPage';
import { AddToCart } from '../Pages/AddToCart'
import { ViewAllPage } from '../Pages/ViewAllPage';
test('Add Book To Cart',async ({page})=>{
    const addtoCart = new AddToCart(page);
    const viewPage = new ViewAllPage(page);
    const loginpage = new LoginPage(page);
    await loginpage.gotoLoginPage();
    await loginpage.login('testing2026@gmail.com','123456789');
    await viewPage.gotoBooksPage();
    await addtoCart.addBookToCart();

})
