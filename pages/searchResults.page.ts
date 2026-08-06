import type { Locator, Page } from '@playwright/test';

// 封装一家 hotel 的卡片信息
export interface HotelCardSummary {
    name: string;
    rating: string;
}

export class SearchResultsPage {
    readonly page: Page;

    readonly filterTitle: Locator;
    readonly staysFoundHead: Locator;
    
    // 搜索结束出现，之后会淡出
    readonly searchStatusBar: Locator;

    // 非骨架，定位到所有卡片
    readonly hotalCards: Locator;

    // 用以验证 search result 
    readonly firstHotelLocationSpan: Locator;


    constructor(page: Page) {
        this.page = page;

        this.filterTitle = page.getByRole('heading', { name: /Filters/i } );
        this.staysFoundHead = page.getByRole('heading', { name: /stays? found/i });

        // 这个 Bar 在显示之后会淡出
        this.searchStatusBar = page.getByText('Search Complete!', { exact: false });

        this.hotalCards = page.locator('div.hotel-card-animate');

        this.firstHotelLocationSpan = this.hotalCards.first().locator('div.items-start > span.line-clamp-1');
    }

    /**
     * 不需要 navigate() 这个方法，因为不会主动进这个页面，都是 search 之后进入
     */

    async waitForLoaded() {
        await this.filterTitle.waitFor({ state: 'visible'});
        await this.staysFoundHead.waitFor({ state: 'visible'});

        await this.searchStatusBar.waitFor({ state: 'visible' });

        await this.hotalCards.first().waitFor({ state: 'visible' });
    }

    /**
     * 获取第1家 hotel 卡片的数据
     */
    
    async getFirstHotelSummary(): Promise<HotelCardSummary> {

        const firstCard = this.hotalCards.first();

        const name = await firstCard.locator('h3').innerText();

        const rawRating = await firstCard.locator('div.flex > span:has-text("(")').innerText();
        const rating = rawRating.slice(1, -1).trim();      // 去掉括号

        const rawPrice = await firstCard.locator('p.font-bold').innerText();
        const priceMatch = rawPrice.match(/\d+\.\d+|\d+/);       // 去单位，只留数字
        const price = priceMatch ? priceMatch[0] : '';

        return {
            name: name.trim(),
            rating: rating.trim(),
        };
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

