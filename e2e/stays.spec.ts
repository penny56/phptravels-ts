import { test, expect } from '@playwright/test';
import { StaysPage } from '../pages/stays.page.js';
import { StaysSearchResultsPage } from '../pages/staysSearchResults.page.js';
import { bookStaysData } from '../data/stays.data.js';
import { hotelNames } from '../data/stays.data.js';
import { HotelDetailsPage } from '../pages/staysHotelDetails.page.js';

/**
 * spec.ts - 负责"测试逻辑"，要 import page.ts, data.ts, expect
 *         - await loginPage.login(...);
 *           await expect(page).toHaveURL(/dashboard/);
 *         - await staysPage.selectNationality('China');
 *           await expect(staysPage.nationalityTrigger).toContainText('China');    
 * page.ts - 负责"操作页面"，不要 import data.ts，不建议使用 expect
 *         - async login(...) { ... }
 *         - async selectNationality(...) { ... }
 *         - async selectDate(...) { ... }
 * data.ts - 负责"提供数据"
 * 
 */
test.describe('PHPTravel book hotel', () => {

    let staysPage: StaysPage;
    let searchResultPage: StaysSearchResultsPage;

    test.beforeEach(async ({ page }) => {

        // 初始化
        staysPage = new StaysPage(page);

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
        const checkInDate = 'Aug 29, 2026'

        await staysPage.selectBookDate(checkInDate);

        // 验证
        await expect(staysPage.checkInInput).toHaveValue(checkInDate);
        // 因为 checkOutDate是 checkInDate的后一天，难以验证。
    });

    /**
     * 当在 Destination or Hotel Name field里选择 Hotel (如 'Address Downtown Dubai')
     * 则会是与 Test1 完全不同的逻辑。
     */

    test('3) set destination and Nationality successfully', async({}) => {
        await staysPage.selectDestination('Dubai');
        await staysPage.selectNationality('China');
    });
    /**
     * Frontend 在HTML5前端拦截的错误 email 格式
     * 期望浏览器执行 HTML5 原生 Email 格式校验。
     */
    for (const stayInfo of bookStaysData) {
        test(`4) Search hotels in ${stayInfo.destination}`, async ({ page }) => {
            // 0. 只为这个 case 专门准备的，所以不需要放在 beforeEach() 里做初始化
            searchResultPage = new StaysSearchResultsPage(page);

            // 1. 输入 destination, checkIn时间，nationality，点击 Search
            await staysPage.doSearch(stayInfo.destination, stayInfo.checkIn, stayInfo.nationality);
            
            // 2. 等待 searchResult 页面加载
            await searchResultPage.waitForLoaded();

            await expect(page).toHaveURL(/\/stays\//);
            await expect(searchResultPage.filterTitle).toBeVisible();
            await expect(searchResultPage.staysFoundSpan).toBeVisible();

            // 3. 获取 hotel 卡片的数量
            const hotelCount = await searchResultPage.getHotelCount();

            // 4. 验证 hotel 卡片的数量与 搜索显示的 "x stays found" 是否相同
            await expect(searchResultPage.staysFoundSpan).toContainText(`${hotelCount}`);
            
            // 5. 若搜索出 hotel，验证：验证 hotel card 的 Location 信息携带 destination 信息
            //    若没有搜索出 hotel，验证 
            if (hotelCount > 0) {
                // 验证第1个 Location 包含 destination
                const firstLocationText = await searchResultPage.getFirstHotelLocationText();
                expect(firstLocationText?.toLocaleLowerCase()).toContain(stayInfo.destination.toLowerCase());
            } else {
                // 无搜索结果，也需要验证是否显示：No stays found
                expect(searchResultPage.noStaysFound).toBeVisible();
            }

        });
    }

    for (const hotelName of hotelNames) {
        test(`5) Direct navigate to "${hotelName}" details page`, async ({ page }) => {
            // 0. 初始化
            const hotelDetailsPage = new HotelDetailsPage(page);
            
            // 1. 在 destination 直接输入 hotel 名（而非地名）
            await staysPage.selectDestination(hotelName);

            // 2. 选择 nationality
            await hotelDetailsPage.selectNationality('CN');

            // 3. 显式等待加载完成
            await hotelDetailsPage.waitForLoaded();

            // 4. expect
            await expect(hotelDetailsPage.hotelTitle).toContainText(hotelName);
        });
    }

});