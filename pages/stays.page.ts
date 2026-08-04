// pages/stays.page.ts
import type { Locator, Page } from '@playwright/test';
import { getDayFromDateString } from '../utils/string.js';

export class StaysPage {
    readonly page: Page;

    // Destination
    readonly destinationTrigger: Locator;
    readonly destinationPanel: Locator;
    readonly destinationSearchInput: Locator;

    // Date
    readonly checkInInput: Locator;
    readonly checkOutInput: Locator;

    // Nationality
    readonly nationalityTrigger: Locator;
    readonly nationalityPanel: Locator;
    readonly nationalitySearchInput: Locator;

    // others
    readonly acceptWarningButton: Locator;
    readonly searchButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Destination
        this.destinationTrigger = page.locator('#st_dest_trigger');
        this.destinationPanel = page.locator('#st_dest_panel');
        this.destinationSearchInput = page.locator('#st_dest_q');

        // Date
        this.checkInInput = page.locator('input[name="checkin_date"]');
        this.checkOutInput = page.locator('input[name="checkout_date"]');

        // Nationality
        this.nationalityTrigger = page.locator('#st_nat_trigger');
        this.nationalityPanel = page.locator('#st_nat_panel');
        this.nationalitySearchInput = page.locator('#st_nat_q');

        // others
        this.acceptWarningButton = page.getByRole('button', { name: 'I Understand & Continue' });
        this.searchButton = page.getByRole('button', { name: 'Search Hotels'});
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
        await this.destinationSearchInput.waitFor({ state: 'visible' });
        // 3. 输入国家
        await this.destinationSearchInput.fill(destination);
        // 4. 点击国家
        await this.destinationPanel.getByText(destination, { exact: true }).first().click();
        // 5. 确保消失，不会影响其它操作
        await this.destinationPanel.waitFor({ state: 'hidden'});
    }

    /**
     * 选择入住日期（离店日期自动跟进为次日），并优雅收起日历
     * @param checkInDate 入住日期文本，如 "Aug 20, 2026"
     */
    async selectBookDate(checkInDate: string) {
        const checkInDay = getDayFromDateString(checkInDate);
        
        // 1. 点击 Check-in 输入框唤起日历
        await this.checkInInput.click();

        // 2. 直接定位并点击入住日期（.first() 保证取到当前月份第一个匹配项）
        await this.page.getByRole('table').getByText(checkInDay, { exact: true }).first().click();

        // 3. 点击页面左上角空白处（Outside Click），强行触发日历面板失焦收起
        await this.page.click('body', { position: { x: 0, y: 0 } });

        // 4. 确保日历表格彻底隐藏，把交互焦点干净地交给下一个步骤
        await this.page.getByRole('table').first().waitFor({ state: 'hidden' });
    }

    /*
    async selectGuests(guest: GuestInfo) {

    }
    */
    async selectNationality(country: string) {
        // 1. 打开 nationality 下拉列表
        await this.nationalityTrigger.click();
        // 2. 等待搜索框出现
        await this.nationalitySearchInput.waitFor({ state: 'visible' });
        // 3. 输入国家
        await this.nationalitySearchInput.fill(country);
        // 4. 点击国家
        await this.nationalityPanel.getByText(country, { exact: true }).click();
    }

    async doSearch(destination: string, checkInDate: string, nationality: string) {
        await this.selectDestination(destination);
        await this.selectBookDate(checkInDate);
        await this.selectNationality(nationality);

        await this.searchButton.click();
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