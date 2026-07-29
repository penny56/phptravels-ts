// pages/stays.page.ts
import { expect, type Locator, type Page } from '@playwright/test';

export class StaysPage {
    readonly page: Page;

    // Destination
    readonly destinationTrigger: Locator;
    readonly destinationPanel: Locator;
    readonly destinationSearchInput: Locator;

    // Nationality
    readonly nationalityTrigger: Locator;
    readonly nationalityPanel: Locator;
    readonly nationalitySearchInput: Locator;

    // others
    readonly acceptWarningButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Destination
        this.destinationTrigger = page.locator('#st_dest_trigger');
        this.destinationPanel = page.locator('#st_dest_panel');
        this.destinationSearchInput = page.locator('#st_dest_q');

        // Nationality
        this.nationalityTrigger = page.locator('#st_nat_trigger');
        this.nationalityPanel = page.locator('#st_nat_panel');
        this.nationalitySearchInput = page.locator('#st_nat_q');

        // others
        this.acceptWarningButton = page.getByRole('button', { name: 'I Understand & Continue' })
    }

    async navigate() {
        await this.page.goto('https://phptravels.net/stays')
    }

    /**
     * 封装跳过挡板
     */
    async dismissDemoWarning() {
        await this.acceptWarningButton.waitFor({ state: 'visible', timeout: 5000 });
        await this.acceptWarningButton.click();
    }

    async selectDestination(destination: string) {
        // 1. 打开 destination 下拉列表
        await this.destinationTrigger.click();

        // 2. 等待搜索框出现
        await expect(this.destinationSearchInput).toBeVisible();

        // 3. 输入国家
        await this.destinationSearchInput.fill(destination);

        // 4. 点击国家
        await this.destinationPanel.getByText(destination).first().click();

        // 5. 验证
        await expect(this.destinationTrigger).toContainText(destination);
    }

    async selectDate(checkIn: Date, checkOut: Date) {

    }
    /*
    async selectGuests(guest: GuestInfo) {

    }
    */
    async selectNationality(country: string) {
        // 1. 打开 nationality 下拉列表
        await this.nationalityTrigger.click();

        // 2. 等待搜索框出现
        await expect(this.nationalitySearchInput).toBeVisible();

        // 3. 输入国家
        await this.nationalitySearchInput.fill(country);

        // 4. 点击国家
        await this.nationalityPanel.getByText(country, { exact: true }).click();

        // 5. 验证
        await expect(this.nationalityTrigger).toContainText(country);
    }

    async clickSearch() {

    }

    /*
    async bookStays(data: BookingData) {
        await this.selectHotel(data.hotel);
        await this.selectDate(data.checkIn, data.checkOut);
        await this.selectGuests(data.guests);
        await this.selectNationality(data.nationality);

        await this.clickSearch();
    }
        */
}