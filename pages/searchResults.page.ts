import type { Locator, Page } from '@playwright/test';

export class SearchResultsPage {
    readonly page: Page;

    readonly filterTitle: Locator;


    constructor(page: Page) {
        this.page = page;

        this.filterTitle = page.getByRole('heading', {name: /Filters/i });
    }

    /**
     * 不需要 navigate() 这个方法，因为不会主动进这个页面，都是 search 之后进入
     */
}

