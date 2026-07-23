import { test, expect } from '@playwright/test';
import { LoginPage} from '../../Playwright_POM_Demo/pages/login'

test('test', async ({ page }) => {

    const Login = new LoginPage(page)

    await Login.gotoLoginPage()
    await Login.login('tomsmith', 'SuperSecretPassword!')

});
