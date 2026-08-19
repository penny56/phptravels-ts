import type { Locator, Page } from '@playwright/test';
import { getDayFromDateString } from '../utils/string.js';

export class FlightsPage {
    readonly page: Page;

    // type
    /**
     * 定义一个父 container，其中包含3个buttons:
     *  <button>
            ...
            <span>One Way</span>
        </button>

        <button>
            ...
            <span>Round Trip</span>
        </button>

        <button>
            ...
            <span>Multi-City</span>
        </button>
     */
    readonly tripTypeContainer: Locator;

    // class
    readonly classDropdownTrigger: Locator;
    readonly classDropdownPanel: Locator;

    // departure
    readonly departureTrigger: Locator;
    readonly departurePanel: Locator;
    readonly departureSearchInput: Locator;

    // arrival
    readonly arrivalTrigger: Locator;
    readonly arrivalPanel: Locator;
    readonly arrivalSearchInput: Locator;

    // Date
    readonly departureDateInput: Locator;
    readonly returnDateInput: Locator;

    // others
    readonly acceptWarningButton: Locator;

    // search button
    readonly searchButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // trip type
        // 找到一个 class 为 inline-flex 的 div，并且这个 div 内部包含一个名为 One Way 的 button。（其实找 Round Trip 或者 Multi-City 都可以，定位到同一个 div 是目的）
        this.tripTypeContainer = page.locator('div.inline-flex').filter({ hasText: 'One Way' });
        
        // class
        // 这里的 '>' 的意思是：input[name="class"] 必须是这个 div 的直接子元素。 
        const classContainer = page.locator('div:has(> input[name="class"])');
        this.classDropdownTrigger = classContainer.locator('button');
        this.classDropdownPanel = classContainer.locator('div[x-show="open"]');

        // departure
        this.departureTrigger = page.locator('#fl_from_trigger');
        this.departurePanel = page.locator('#fl_from_panel');
        this.departureSearchInput = page.locator('#fl_from_q');

        // arrival
        this.arrivalTrigger = page.locator('#fl_to_trigger');
        this.arrivalPanel = page.locator('#fl_to_panel');
        this.arrivalSearchInput = page.locator('#fl_to_q');

        // Date
        this.departureDateInput = page.locator('#flights_departure_date');
        this.returnDateInput = page.locator('#flights_return_date');

        // Others
        this.acceptWarningButton = page.getByRole('button', { name: 'I Understand & Continue' });

        // Search Button
        this.searchButton = page.locator('button[type="submit"]')


    }

    async navigate() {
        await this.page.goto('https://phptravels.net/flights');
    }

    /**
     * 封装跳过挡板
     */
    async dismissDemoWarning() {
        await this.acceptWarningButton.waitFor({ state: 'visible', timeout: 5000 });
        await this.acceptWarningButton.click();
    }

    /**
     * 选择舱位 (例如: 'Economy', 'Business', 'First Class', 'Economy Premium')

    async selectFlightClass(className: string) {
        // 1. 点击触发按钮展开下拉菜单
        await this.classDropdownTrigger.click();

        // 2. 等待下拉面板展开可见
        await this.classDropdownPanel.waitFor({ state: 'visible' });

        // 3. 根据传入的文本精确点击对应选项（如 'Business'）
        await this.classDropdownPanel.getByText(className, { exact: true }).click();
    }
     */

    /**
     * 选择trip type
     * 使用 TypeScript 联合类型限制传入值，防止拼写错误
     */
    async selectType(tripType: 'One Way' | 'Round Trip' | 'Multi-City') {

        // const targetButton = this.tripTypeContainer.locator('button', { hasText: tripType });
        const targetButton = this.tripTypeContainer.getByRole('button', { name: tripType });

        await targetButton.click();
    }

    async selectClass(flightClass: 'Economy' | 'Economy Premium' | 'Business' | 'First Class') {
        // 1. 打开 class 下拉列表
        await this.classDropdownTrigger.click();
        // 2. 等待 panel 出现
        await this.classDropdownPanel.waitFor({ state: 'visible' });
        // 3. 点击 flightClass
        await this.classDropdownPanel.getByText(flightClass, { exact: true }).first().click();
        // 4. 确保 panel 消失
        await this.classDropdownPanel.waitFor({ state: 'hidden' });
    }

    async selectDepartureAndArrival(departure: string, arrival: string) {
        // 设置 departure
        await this.departureTrigger.click();
        await this.departureSearchInput.waitFor({ state: 'visible' });
        await this.departureSearchInput.fill(departure);
        await this.departurePanel.getByText(departure, { exact: true }).first().click();
        await this.departurePanel.waitFor({ state: 'hidden' });

        // 设置 arrival
        await this.arrivalTrigger.click();
        await this.arrivalSearchInput.waitFor({ state: 'visible' });
        await this.arrivalSearchInput.fill(arrival);
        await this.arrivalPanel.getByText(arrival, { exact: true }).first().click();
        await this.arrivalPanel.waitFor({ state: 'hidden' });        
    }

    /**
     * 选择航班出发日期
     *
     * 无论当前是 One Way 还是 Round Trip，都只设置 Departure Date。
     * Round Trip 在选择 Departure Date 后会自动进入 Return Date，
     * 此时通过 Outside Click 关闭日期选择器，不主动设置 Return Date。
     *
     * @param departure 出发日期，例如 "Aug 12, 2026"
     */
    async selectDate(departure: string) {
        const departureDay = getDayFromDateString(departure);

        // 1. 点击 Departure Date 输入框，打开 Calendar
        await this.departureDateInput.click();

        // 2. 选择 day
        //    如果使用 .first() 有可能点到了“上个月”置灰禁用的日期，这里使用 .last() 来避免这个问题
        await this.page.getByRole('table').getByText(departureDay, { exact: true }).last().click();

        // 3. 无论 One Way 还是 Round Trip，都点击页面其它位置
        //    如果 Round Trip，此时 Return Date calendar 仍然打开；
        //    Outside Click 会使其关闭。
        await this.page.click('body', { position: { x: 0, y: 0 } });

        // 4. 确保 Calendar 已经完全关闭
        await this.page.getByRole('table').first().waitFor({ state: 'hidden' });
    }
}