import { test, expect } from '@playwright/test';
import { FlightsPage } from '../pages/flights.page.js';
import { flightData } from '../data/flights.data.js';

test.describe('PHPTravel book flight', () => {
    let flightsPage: FlightsPage;

    test.beforeEach(async ({ page }) => {

        // 初始化
        flightsPage = new FlightsPage(page);

        await flightsPage.navigate();
        await flightsPage.dismissDemoWarning();
    });

    test.afterEach(async ({ page }) => {
        await page.waitForTimeout(1000);
    });

    test('1) Do a Round-Trip search flight', async({ page }) => {
        // 1. 
        await flightsPage.selectType('Round Trip');
        await expect(flightsPage.departureDateInput).toBeVisible();
        await expect(flightsPage.returnDateInput).toBeVisible();
        
        // 2. 
        await flightsPage.selectClass('Business');
        await expect(flightsPage.classDropdownTrigger).toContainText('Business');

        // 3. 
        await flightsPage.selectDepartureAndArrival('Beijing, China', 'London, England, United Kingdom');
        await flightsPage.selectDate('Aug 12, 2026')
    });

    for (const flight of flightData) {
        test(`2) Search ${flight.tripType} flight from ${flight.departureCity} to ${flight.arrivalCity}`, async({ page }) => {
            console.log('text');
        });
    }
});