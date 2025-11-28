describe('Prijava', () => {
  it('Preverja prijavo uporabnika z emailom in geslom', () => {

    cy.visit('http://localhost:3000/');
    cy.get('input[name="email"]').type('alen@gmail.com');
    cy.get('input[name="password"]').type('123');
    cy.get('button').contains('Login').click();
    cy.url().should('eq', 'http://localhost:3000/tasks');
    cy.getCookie('token').should('exist').then((cookie) => {
      expect(cookie.value).to.not.be.empty;
    });
  });

});
