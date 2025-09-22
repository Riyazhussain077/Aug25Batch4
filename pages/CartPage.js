exports.CartPage = class CartPage {

    constructor(page) {
        this.page = page;
        this.noOfProducts = '//tbody[@id="tbodyid"]/tr/td[2]'
    }


    async checkProductIncart(productName) {

        const productsIncart = await this.page.$$(this.noOfProducts)
        for(const product of productsIncart) {
            console.log(await product.textContent());
            if(productName === await product.textContent()) {
                break;
            }
            
        }
    return true;
    }
}