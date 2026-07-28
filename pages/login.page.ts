import type { Locator, Page } from '@playwright/test';

/**
 * POM 的实现：
 * - 有3个业务级POM (优先)
 *   > navigate() | dismissDemoWarning() | submitLogin()
 * - 有6个对象级POM (最好只出现在expect()里)
 *   > page | emailInput | passwordInput | loginButton | acceptWarningButton | errorAlert
 */

export class LoginPage {
    readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    readonly acceptWarningButton: Locator;
    readonly errorAlert: Locator;
    
    /**
     * 构造函数：初始化登录页面的 Page 对象与相关 locator
     * @param page 
     */
    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.locator('#email');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.getByRole('button', { name: /Sign In/i });

        this.acceptWarningButton = page.getByRole('button', { name: 'I Understand & Continue' })
        this.errorAlert = page.getByText(/Error Invalid Credentials/i);
    }

    async navigate() {
        await this.page.goto('https://phptravels.net/login')
    }

    /**
     * 封装跳过挡板
     */
    async dismissDemoWarning() {
        await this.acceptWarningButton.waitFor({ state: 'visible', timeout: 5000 });
        await this.acceptWarningButton.click();
    }

    /**
     * 封装统一的登录动作
     */
    async submitLogin(email: string, passwd: string) {
        // 只有传入非空时才执行 fill，那么 case 4 怎么办？
        if (email !== undefined && email !== '') await this.emailInput.fill(email);
        if (passwd !== undefined && passwd !== '') await this.passwordInput.fill(passwd);

        await this.loginButton.click();
    }
}