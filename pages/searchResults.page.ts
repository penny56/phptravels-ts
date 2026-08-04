import type { Locator, Page } from '@playwright/test';

export class SearchResultsPage {
    readonly page: Page;

    readonly filterTitle: Locator;
    readonly staysFoundHead: Locator;
    
    // 搜索结束出现，之后会淡出
    readonly searchStatusBar: Locator;

    // 非骨架，定位到所有卡片
    readonly hotalCards: Locator;

    // 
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
}

