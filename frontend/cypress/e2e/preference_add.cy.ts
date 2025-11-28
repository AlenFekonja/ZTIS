describe('Preference', () => {
  it('Ustvarjanje in uporaba poljubne nastavitve izgleda aplikacije', () => {

      cy.setCookie(
            'token',
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4MTllZWI4ZmMwNzExNzBjNjEzNjkwYSIsImVtYWlsIjoiYWxlbkBnbWFpbC5jb20iLCJsZXZlbCI6MCwicG9pbnRzIjozNSwiYWRtaW4iOnRydWUsImlhdCI6MTc2NDM1ODM3NSwiZXhwIjoxNzkwMjc4Mzc1fQ.MXNIFr-HKHWYqX_oDOZ0odqiz4w8Hbo19uMwqeMb-lU'
      );

    cy.visit('http://localhost:3000/preferences/add');

    cy.get('label').contains('Theme').parent().click();
    cy.contains('li', 'dark').click();
    cy.get('label').contains('Font').parent().click();
    cy.contains('li', /^serif$/).click();
    cy.get('label').contains('Layout').parent().click();
    cy.contains('li', 'list').click();
    cy.get('label').contains('Active').parent().click();
    cy.contains('li', 'Active').click();
    cy.get('button[name="submit"]').click();
    cy.url().should('eq', 'http://localhost:3000/preferences');
    cy.get('[data-layout="list"]').should('exist');

    cy.contains("Active").closest('.preference').within(()=>{
          cy.contains(/^serif$/).should('have.css', 'font-family').and((fontFamily) => {
            expect(fontFamily.toLowerCase()).to.include('serif');
          });
        cy.contains('dark');
        cy.contains('list');
        });

    cy.get('footer').should('have.css', 'background-color').and((bgColor) => {
        expect(bgColor).to.equal('rgb(25, 25, 25)');
    });

  })
})