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
        await page.waitForTimeout(5000);
    });

    test('1) set nationality to China successfully', async({ page }) => {
        await staysPage.selectDestination('Dubai');
        await staysPage.selectNationality('China');
    });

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