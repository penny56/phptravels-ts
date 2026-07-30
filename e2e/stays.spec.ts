import { test, expect } from '@playwright/test';
import { StaysPage } from '../pages/stays.page.js';

test.describe('PHPTravel book hotel', () => {

    let staysPage: StaysPage

    test.beforeEach(async ({ page }) => {
        staysPage = new StaysPage(page);

        await staysPage.navigate();
        await staysPage.dismissDemoWarning();
    });

    test.afterEach(async ({ page }) => {
        await page.waitForTimeout(1000);
    });

    /**
     * 当在 Destination or Hotel Name field里选择 Destination（如 Dubai）
     * 这时，需要在其它 filters 里选择完整的值
     * 点击 Search Hotels
     * 显示符合 filters 的 Hotels
     */
    test('1) set destination and others successfully', async({ page }) => {
        await staysPage.selectDestination('Dubai');
        await staysPage.selectNationality('China');
    });

    /**
     * 其实这里并没有真正传给 stays.page.ts
     * 只是选择了日期中的“日”，比如12与15，这里要注意 checkIn的日日期要早于 checkOut的日期
     */
    test('2) set the checkin date and checkout date', async({ page }) => {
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

    /*
    await staysPage.bookStays({
        hotel: "Tokyo",
        checkIn: "2026-08-01",
        checkOut: "2026-08-05",
        guests: {
            adults: 2,
            children: 1,
            rooms: 1
        },
        nationality: "China"
    });
    */

});