import type { Locator, Page } from "@playwright/test";

export class HotelDetailsPage {
    readonly page: Page;

    readonly hotelTitle: Locator;
    readonly hotelRating: Locator;
    
    readonly nationalityDropdown: Locator;

    constructor(page: Page) {
        this.page = page;

        this.hotelTitle = page.locator('h2');
        this.hotelRating = page.locator('svg.text-orange-500');

        this.nationalityDropdown = page.locator('select[x-model="selectedNationality"]');
    }

    async waitForLoaded() {
        await this.hotelTitle.waitFor({ state: "visible" });
    }

    async selectNationality(countryCode: string = 'CN') {
        // 不需要手动 waitFor，selectOption() 会自动等待 dropdown出现
        await this.nationalityDropdown.selectOption(countryCode);
    }
}