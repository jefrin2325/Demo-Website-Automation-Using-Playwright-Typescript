import fs from 'fs';
import {test} from '@playwright/test';
import {LoginPage} from '../Pages/LoginPage';



const json_Path ='data/login_credentials.json'
const loginData: any =JSON.parse(fs.readFileSync(json_Path,'utf-8'));

test.describe('Login Test', async ()=>{
    for (const data of loginData){
        test(`Testing for email : "${data.email}" and Password :"${data.password}"`,async ({page})=>{
            const loginPage = new LoginPage(page);
            await loginPage.gotoLoginPage();
            if (data.validity == "valid") {
                await loginPage.login(data.email, data.password); 
            }
            else{
                await loginPage.invalid_Login(data.email, data.password);
            }
        });
    }
})

