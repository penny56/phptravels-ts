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
        await page.waitForTimeout(5000);
    });

    test('1) Do a Round-Trip search flight', async({ }) => {

        // 1. Set the flight type
        await flightsPage.selectType('Round Trip');
        await expect(flightsPage.departureDateInput).toBeVisible();
        await expect(flightsPage.returnDateInput).toBeVisible();
        
        // 2. Set the flight class
        await flightsPage.selectClass('Business');
        await expect(flightsPage.classDropdownTrigger).toContainText('Business');

        // 3. Set the flight departure and arrival
        const departurePort = 'Beijing Capital International Airport';
        const departureIATA = 'PEK';
        const arrivalPort = 'London Heathrow Airport';
        const arrivalIATA = 'LHR'

        await flightsPage.selectDepartureAndArrival(departurePort, arrivalPort);

        await expect(flightsPage.departureTrigger).toContainText(departureIATA);
        await expect(flightsPage.arrivalTrigger).toContainText(arrivalIATA);

        // 4. Set the flight date
        const departureDate = 'Aug 29, 2026'
        await flightsPage.selectDate(departureDate);

        await expect(flightsPage.departureDateInput).toHaveValue(departureDate);
    });

    for (const flight of flightData) {
        test(`2) Search ${flight.tripType} flight from ${flight.departurePort} to ${flight.arrivalPort}`, async({ page }) => {
            console.log('text');
        });
    }
});