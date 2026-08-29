import {test} from '@playwright/test';
import { ViewAllPage } from '../Pages/ViewAllPage';

let allPage: ViewAllPage;

test.beforeEach(async ({ page }) => {
    allPage = new ViewAllPage(page);
});


test('Verify the Books Page without Login',async({page})=>{
    await allPage.gotoLoginPage();
    await allPage.gotoBooksPage();

})
test('Verify the Computers Page without Login',async({page})=>{
    await allPage.gotoLoginPage();
    await allPage.gotoComputerPage();

})
test('Verify the Electronics Page without Login',async({page})=>{
    await allPage.gotoLoginPage();
    await allPage.gotoElectronicsPage();

})
test('Verify the Shoes Page without Login',async({page})=>{
    await allPage.gotoLoginPage();
    await allPage.gotoShoesPage();

})
test('Verify the Download Page without Login',async({page})=>{
    await allPage.gotoLoginPage();
    await allPage.gotoDownloadsPage();

})
test('Verify the Jewelry Page without Login',async({page})=>{
    await allPage.gotoLoginPage();
    await allPage.gotoJewelryPage();

})
test('Verify the Gift Card Page without Login',async({page})=>{
    await allPage.gotoLoginPage();
    await allPage.gotoGiftCardsPage();

})