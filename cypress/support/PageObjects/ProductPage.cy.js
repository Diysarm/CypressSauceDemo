class ProductPage{

    validateOnProductPage(){
        return cy.get('.title')
    }
    countProducts(){
        return cy.get('.inventory_item_label').each(($el, index) =>{
            
        })
    }
    addToCartProduct(){
        const backpack = cy.get('button[id="add-to-cart-sauce-labs-backpack"]').click().then(() => cy.get('button[id="remove-sauce-labs-backpack"]'))
        const bike = cy.get('button[id="add-to-cart-sauce-labs-bike-light"]').click().then(() => cy.get('button[id="remove-sauce-labs-bike-light"]'))
        return cy.wrap([backpack,bike])
    }
    cartProduct(){
        const badgeCart = cy.get('.shopping_cart_badge')
        const cartButton = cy.get('.shopping_cart_link')
        return cy.wrap([badgeCart, cartButton])
    }
}

export default ProductPage