import type { Locator, Page } from '@playwright/test';

// 封装一家 hotel 的卡片信息
export interface HotelCardSummary {
    name: string;
    rating: string;
}

export class SearchResultsPage {
    readonly page: Page;

    // searchResult页面中左侧的filter文字
    readonly filterTitle: Locator;
    // searchResult页面中右侧的'stays found'文字
    // 如果有8个hotel，则显示：8 stays found
    // 如果没有任何 hotel，则显示：0 stays found
    readonly staysFoundHead: Locator;
    
    // 搜索结束出现，之后会淡出
    readonly searchStatusBar: Locator;

    // 非骨架，定位到所有卡片
    readonly hotalCards: Locator;

    constructor(page: Page) {
        this.page = page;

        this.filterTitle = page.getByRole('heading', { name: /Filters/i } );

        // 这里要注意，有一个隐藏的“h3 → No Stays found”，所以定位要小心
        this.staysFoundHead = page.locator('h2', { hasText: /stays? found/i });

        // 这个 Bar 在显示之后会淡出
        this.searchStatusBar = page.getByText('Search Complete!', { exact: false });

        this.hotalCards = page.locator('div.hotel-card-animate');

    }

    /**
     * 不需要 navigate() 这个方法，因为不会主动进这个页面，都是 search 之后进入
     */

    async getStaysFoundCount(): Promise<number> {
        const text = await this.staysFoundHead.innerText();

        const match = text.match(/(\d+)\s+stays?\s+found/i);

        if (!match) {
            throw new Error(`Unexpected stays found text: "${text}"`);
        }

        return Number(match[1]);
    }

    async waitForLoaded() {
        await this.filterTitle.waitFor({ state: 'visible'});
        await this.staysFoundHead.waitFor({ state: 'visible'});
        await this.searchStatusBar.waitFor({ state: 'visible' });

        const expectedHotelCount = await this.getStaysFoundCount();

        if (expectedHotelCount > 0) {
            await this.hotalCards.first().waitFor({ state: 'visible' });
        }
    }

    /**
     * 获取当前搜索结果中的酒店总卡片数
     */
    async getHotelCount(): Promise<number> {
        return await this.hotalCards.count();
    }

    /**
     * 安全地获取第一家酒店的 Location 文本
     * - 有卡片：返回 location 字符串
     * - 0 卡片：安全返回 null，绝不引发 Timeout 崩溃
     */

    async getFirstHotelLocationText(): Promise<string | null> {

        const count = await this.getHotelCount();

        if (count === 0) {
            return null;
        }

        const firstLocationSpan = this.hotalCards.first().locator('div.items-start > span.line-clamp-1');

        const firstLocationText = await firstLocationSpan.innerText();
        return firstLocationText.trim();
    }


    /**
     * 点击第1家 hotel 的 more details，并捕获新标签页
     * 
     * 新开 Tab，Playwright 的控制权转移到了新页面，所以 POM 需要通过 return newPage 来“接住”这个新 Tab 的灵魂，测试脚本才能对它进行操控。
     * - 每一个 Tab（标签页）都对应一个独立的 Page 对象，通过 Promise.all 捕获并 return 这个新页面的 newPage 实例。
     *   之后如何在 spec.ts 中使用这个 newPage 呢？
     *   1) newTab = await searchResultPage.clickFirstHotelMoreDetails() // 拿到新的tab page对象（指针）
     *   2) hotelDetailsPage = new HotelDetailsPage(newTab)   // 
     *   3) await expect(hotelDetailsPage.hotelTitle).toContainText()  
     */

    async clickFirstHotelMoreDetails(): Promise<Page> {
        const firstCard = this.hotalCards.first();
        const moreDetailsButton = firstCard.getByRole('link', { name: 'More Details'});

        const [newPage] = await Promise.all([
            this.page.context().waitForEvent('page'), moreDetailsButton.click()
        ]);

        await newPage.waitForLoadState('domcontentloaded');
        return newPage;
    }
}

