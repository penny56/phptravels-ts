import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page.js';
import { frontendValidationCases } from '../data/login.data.js';

/**
 * 注意：loginPage 与 page 2个对象的区别：
 * - loginPage 的立场：“我只是个登录页的向导，我的任务在点击按钮的那一刻就结束了。至于浏览器接下来飞到了哪个网站，别问我，我管不着。”
 * - page 的立场：“我是浏览器的化身，无论你怎么跳转、跨域、换页面，我都在高空俯视着整个标签页的全局状态。”
 */

// 直接定义在文件顶部，只对当前 spec 文件可见
const VALID_USER = {
    email: 'user@phptravels.com',
    password: 'demouser'
};

test.describe('PHPTravel login', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);

        await loginPage.navigate();
        await loginPage.dismissDemoWarning();
    });

    test.afterEach(async ({ page }) => {
        await page.waitForTimeout(500);
    });

    test('1) Login successfully: login with valid user/password', async({ page }) => {
        await loginPage.submitLogin(VALID_USER.email, VALID_USER.password);
        await expect(page).toHaveURL(/dashboard/i);
    });

    // 会显示：“Error Invalid Credentials”
    test('2) Invalid Password: wrong password', async({ page }) => {
        await loginPage.submitLogin(VALID_USER.email, '12345');
        await expect(loginPage.errorAlert).toBeVisible();
        await expect(page).toHaveURL(/login/i);
    });

    // 这个 field 下面会弹出一个“请填写此字段”的提示
    // 浏览器原生 HTML5 表单校验提示（Constraint Validation）
    // 不是由HTML/DOM节点生成，在 inspect/element 无法搜索到
    test('3) empty email: email field leave blank', async({ page }) => {
        // 1. leave email field blank and click login button
        await loginPage.passwordInput.fill('123456');
        await loginPage.loginButton.click();

        // 2. verify the email field is in "未校验通过" state
        // 2.1 verify input field toBeFalsy()
        const isEmailValid = await loginPage.emailInput.evaluate((input: HTMLInputElement) => input.validity.valid);
        // 2.2 预期为 false，未通过校验
        expect(isEmailValid).toBeFalsy();

        // 3. verify url 没有跳转
        await expect(page).toHaveURL(/login/i)
    });

    test('4) empty password: password field leave blank', async({ page }) => {
        // 1. leave password field blank and click login button
        await loginPage.emailInput.fill(VALID_USER.email);
        await loginPage.loginButton.click();

        // 2. verify the email field is in "未校验通过" state
        // 2.1 verify input field toBeFalsy()
        const isEmailValid = await loginPage.passwordInput.evaluate((input: HTMLInputElement) => input.validity.valid);
        // 2.2 预期为 false，未通过校验
        expect(isEmailValid).toBeFalsy();

        // 3. verify url 没有跳转
        await expect(page).toHaveURL(/login/i)
    });

    /**
     * Frontend 在HTML5前端拦截的错误 email 格式
     * 期望浏览器执行 HTML5 原生 Email 格式校验。
     */
    for (const tc of frontendValidationCases) {
        test(` 5) email error: ${tc.desc}`, async ({ page }) => {
            const password = '12345'

            // 1. 使用 data.email 登录
            await loginPage.submitLogin(tc.email, password);

            // 2. 调用浏览器原生 Constraint Validation API，
            // 获取 Email 输入框的校验状态，这里只读取本用例关心的两个字段：
            // - valid         : 输入框是否通过校验
            // - typeMismatch  : 是否因为 Email 格式错误导致校验失败
            const validity = await loginPage.emailInput.evaluate(
                (input: HTMLInputElement) => ({
                    valid: input.validity.valid,
                    typeMismatch: input.validity.typeMismatch
                })
            );

            // 3.1 表单是否 valid
            expect(validity.valid).toBeFalsy();
            // 3.2 是否因为格式不匹配而报错
            expect(validity.typeMismatch).toBeTruthy();

            // 4. 不应发生跳转
            await expect(page).toHaveURL(/login/i);
        });
    }
    
});