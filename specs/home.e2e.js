import {browser, expect} from '@wdio/globals'
describe('Amazon Home page', () => {
    
    it('Acess and verify URL and verify title', async() => {
       await browser.url('./')
       await expect(browser).toHaveURLContaining('amazon')
        await expect(browser).toHaveTitleContaining('Amazon.com')

    });
});