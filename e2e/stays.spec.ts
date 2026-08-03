import { test, expect } from '@playwright/test';
import { StaysPage } from '../pages/stays.page.js';
import { SearchResultsPage } from '../pages/searchResults.page.js';
import { bookStaysData } from '../data/stays.data.js';

/**
 * spec.ts - 负责"测试逻辑"，要 import page.ts, data.ts, expect
 *         - await loginPage.login(...);
 *           await expect(page).toHaveURL(/dashboard/);
 *         - await staysPage.selectNationality('China');
 *           await expect(staysPage.nationalityTrigger).toContainText('China');    
 * page.ts - 负责"操作页面"，不要 import data.ts，不要 import expect
 *         - async login(...) { ... }
 *         - async selectNationality(...) { ... }
 *         - async selectDate(...) { ... }
 * data.ts - 负责"提供数据"
 * 
 */
test.describe('PHPTravel book hotel', () => {

    let staysPage: StaysPage;
    let searchResultPage: SearchResultsPage;

    test.beforeEach(async ({ page }) => {

        // 初始化
        staysPage = new StaysPage(page);
        searchResultPage = new SearchResultsPage(page);

        await staysPage.navigate();
        await staysPage.dismissDemoWarning();
    });

    test.afterEach(async ({ page }) => {
        await page.waitForTimeout(500);
    });

    /**
     * 当在 Destination or Hotel Name field里选择 Destination（如 Dubai）
     * 这时，需要在其它 filters 里选择完整的值
     * 点击 Search Hotels
     * 显示符合 filters 的 Hotels
     */
    test('1) set destination and Nationality successfully', async({}) => {
        await staysPage.selectDestination('Dubai');
        await expect(staysPage.destinationTrigger).toContainText('Dubai');

        await staysPage.selectNationality('China');
        await expect(staysPage.nationalityTrigger).toContainText('China');
    });

    /**
     * 其实这里并没有真正传给 stays.page.ts
     * 只是选择了日期中的“日”，比如12与15，这里要注意 checkIn的日日期要早于 checkOut的日期
     */
    test('2) set the checkin date and checkout date', async({}) => {
        const testData = {
            checkin: 'Aug 12, 2026',
            checkout: 'Aug 15, 2026'
        };

        await staysPage.selectBookDate(testData.checkin, testData.checkout);

        // 验证
        await expect(staysPage.checkInInput).toHaveValue(testData.checkin);
        await expect(staysPage.checkOutInput).toHaveValue(testData.checkout);
    });

    /**
     * 当在 Destination or Hotel Name field里选择 Hotel (如 'Address Downtown Dubai')
     * 则会是与 Test1 完全不同的逻辑。
     */

    test('3) set destination and Nationality successfully', async({ page }) => {
        await staysPage.selectDestination('Dubai');
        await staysPage.selectNationality('China');
    });
    /**
     * Frontend 在HTML5前端拦截的错误 email 格式
     * 期望浏览器执行 HTML5 原生 Email 格式校验。
     */
    for (const stayInfo of bookStaysData) {
        test(`4) Hotels in ${stayInfo.destination}`, async ({ page }) => {
            
            await staysPage.doSearch(stayInfo.destination, stayInfo.checkIn, stayInfo.checkOut, stayInfo.nationality);
            
            await expect(page).toHaveURL(/\/stays\//);

            await expect(searchResultPage.filterTitle).toBeVisible();



        });
    }
});