// pages/tours.page.ts
import type { Locator, Page } from '@playwright/test';
import { getDayFromDateString } from '../utils/string.js';

export class ToursPage {
    readonly page: Page;

    // Destination
    /**
     * 复合交互组件：
     * - destinationTrigger: 打开浮层
     * - destinationSearchInput: 输入过滤词
     * - destinationPanel: 定位并点击过滤后的候选结果
     */
    readonly destinationTrigger: Locator;
    readonly destinationPanel: Locator;
    readonly destinationSearchInput: Locator;

    readonly startDateInput: Locator;

    /**
     * 简单静态组件:
     * - durationTrigger: 
     *   > 点击以唤起/展开下拉菜单
     *   > 关闭状态下负责回显并用于断言当前选中值。
     * - durationPanel:
     *   > 选项容器，负责展示候选列表
     */
    readonly durationTrigger: Locator;
    readonly durationPanel: Locator;

    readonly tourTypeTrigger: Locator;
    readonly tourTypePanel: Locator;

    readonly acceptWarningButton: Locator;
    readonly searchButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Destination
        this.destinationTrigger = page.locator('#tr_dest_trigger');
        this.destinationSearchInput = page.locator('#tr_dest_q');
        this.destinationPanel = page.locator('#tr_dest_panel');

        // Date
        this.startDateInput = page.locator('input[name="start_date"]');

        // Duration
        this.durationTrigger = page.locator('#tr_dur_trigger');
        this.durationPanel = page.locator('#tr_dur_panel');

        // tour type
        this.tourTypeTrigger = page.locator('#tr_type_trigger')
        this.tourTypePanel = page.locator('#tr_type_panel')
        
        // others
        this.acceptWarningButton = page.getByRole('button', { name: 'I Understand & Continue' });
        this.searchButton = page.getByRole('button', { name: 'Search Tours'});
    }

    async navigate() {
        await this.page.goto('https://phptravels.net/tours');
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

    async selectDate(startDate: string) {
        const startDay = getDayFromDateString(startDate);

        await this.startDateInput.click();
        await this.page.getByRole('table').getByText(startDay, { exact: true }).last().click();
        await this.page.getByRole('table').first().waitFor({ state: 'hidden' });
    }

    async selectDuration(duration: string) {
        await this.durationTrigger.click();
        await this.durationPanel.getByText(duration, { exact: true }).click();
        await this.durationPanel.waitFor({ state: 'hidden'});
    }

    async selectType(type: string) {
        await this.tourTypeTrigger.click();
        await this.tourTypePanel.getByText(type, { exact: true }).click();
        await this.tourTypePanel.waitFor({ state: 'hidden'});
    }

    async doSearch(destination: string, startDate: string, duration: string, type: string) {
        await this.selectDestination(destination);
        await this.selectDate(startDate);
        await this.selectDuration(duration);
        await this.selectType(type);

        await this.searchButton.click();
    }

}