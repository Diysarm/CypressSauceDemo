import LoginPage from "../../support/PageObjects/LoginPage.cy"
import ProductPage from "../../support/PageObjects/ProductPage.cy"

describe('end to end testing saucedemo', () => {
    before(function() {
        cy.fixture('example').then((data)=> {
            this.data = data
        })
    })
    it('open saucedemo website', function () {
        const loginPage = new LoginPage();

        loginPage.goTo(this.data.urlLoginPage);
        loginPage.validateLogo().should('have.text', 'Swag Labs')
        loginPage.inputCredentials(
        this.data.userName,
        this.data.password
        )

        const productPage = new ProductPage();

        productPage.validateOnProductPage().should('have.text', 'Products')
        productPage.countProducts().should('have.length', 6)

        productPage.addToCartProduct().then(([backpack, bike]) => {
        backpack.should('have.text', 'Remove');
        bike.should('have.text', 'Remove');

        productPage.cartProduct().then(([badgeCart, cartButton]) =>{
            badgeCart.should('have.text', '2').should('have.length', 1)
            cartButton.should('be.visible')
        })
        



})
    })
})