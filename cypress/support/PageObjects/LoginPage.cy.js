class LoginPage{

    goTo(urlLoginPage) {
        cy.visit(urlLoginPage)
    }
    validateLogo(){
        return cy.get('.login_logo')
    }
    inputCredentials(userName, password){
        cy.get('#user-name').type(userName)
        cy.get('#password').type(password)
        cy.get('#login-button').click()
    }
}

export default LoginPage