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
        await this.destinationPanel.getByText(destination).first().click();
    }

    /**
     * 选择入住与离店日期
     * @param checkinDate 入住日期文本，如 "Aug 15, 2026"
     * @param checkoutDate 离店日期文本，如 "Aug 18, 2026"
     */
    async selectBookDate(checkInDate: string, checkOutDate: string) {
        
        const checkInDay = getDayFromDateString(checkInDate);
        const checkOutDay = getDayFromDateString(checkOutDate);
        
        // 1. 点击 Check-in 输入框唤起日历面板
        await this.checkInInput.click();

        // 【核心防御】定义一个只锁定当前“视觉可见”的日历表格容器
        const activeTable = this.page.getByRole('table').filter({ visible: true });

        // 2. 定位 check-in 并执行点击
        const checkInCell = activeTable.getByText(checkInDay, { exact: true }).first();
        await checkInCell.click();

        // 此时点击完 Check-in，平台会自动将面板无缝切换为 Check-out 状态。

        // 3. 等待 check-out 的数字准备就绪
        const checkOutCell = activeTable.getByText(checkOutDay, { exact: true }).first();        

        // 4. 确保 check-out 可见，并点击 check-out
        await checkOutCell.waitFor({ state: 'visible' });

        // 5. 使用 force: true 越过动画遮罩层，直接触发离店日期的点击事件
        await checkOutCell.click({ force: true });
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

    async doSearch(destination: string, checkInDate: string, checkOutDate: string, nationality: string) {
        await this.selectDestination(destination);
        // await this.selectBookDate(checkInDate, checkOutDate);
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