import { test, expect } from '@playwright/test';
import { ToursPage } from '../pages/tours.page.js';
import type { TourDuration, TourType } from '../data/tours.data.js';
import { tourData } from '../data/tours.data.js';

test.describe('PHPTravel book tour', () => {

    let tourPage: ToursPage;

    test.beforeEach(async ({ page }) => {
        // 初始化
        tourPage = new ToursPage(page);

        await tourPage.navigate();
        await tourPage.dismissDemoWarning();

    });

    test.afterEach(async ({ page }) => {
        await page.waitForTimeout(3000);
    });

    test('1) set tour destination successfully', async({}) => {
        const destination = 'Beijing';

        await tourPage.selectDestination(destination);
        await expect(tourPage.destinationTrigger).toContainText(destination);
    });

    test('2) set tour start date successfully', async({}) => {
        const startDate = 'Aug 29, 2026';

        await tourPage.selectDate(startDate);
        await expect(tourPage.startDateInput).toHaveValue(startDate)
    });

    test('3) set tour duration successfully', async({}) => {
        const duration : TourDuration = '2-3 Days';

        await tourPage.selectDuration(duration);
        await expect(tourPage.durationTrigger).toContainText(duration);
    });

    test('4) set tour type successfully', async({}) => {
        const tourType : TourType = 'Beach'

        await tourPage.selectType(tourType);
        await expect(tourPage.tourTypeTrigger).toContainText(tourType);
    });

    for (const tourInfo of tourData) {
        test(`5) Search tours in ${tourInfo.city}`, async ({ page }) => {
            // 0. 只为这个 case 专门准备的，所以不需要放在 beforeEach() 里做初始化
            await tourPage.doSearch(tourInfo.city, tourInfo.startDate, tourInfo.duration, tourInfo.tourType)
        });
    }
});