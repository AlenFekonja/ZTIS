describe('Aktivnosti', () => {
  it('Dodajanje nove aktivnosti', () => {

    cy.setCookie(
        'token',
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4MTllZWI4ZmMwNzExNzBjNjEzNjkwYSIsImVtYWlsIjoiYWxlbkBnbWFpbC5jb20iLCJsZXZlbCI6MCwicG9pbnRzIjozNSwiYWRtaW4iOnRydWUsImlhdCI6MTc2NDM1ODM3NSwiZXhwIjoxNzkwMjc4Mzc1fQ.MXNIFr-HKHWYqX_oDOZ0odqiz4w8Hbo19uMwqeMb-lU'
    );

    cy.visit('http://localhost:3000/tasks/add');

    const id = `Čiščenje sobe-${Date.now()}`;
    cy.get('input[name="title"]').type(id);
    const date = new Date().toISOString().split('T')[0];
    cy.get('input[name="date"]').type(date);
    cy.get('input[name="start_time"]').type('10:00');
    cy.get('input[name="end_time"]').type('12:00');
    cy.get('input[name="description"]').type('Pospravljanje nametanih oblačil');
    cy.get('label').contains('Category').parent().click();
    cy.contains('li', 'Personal').click();
    cy.get('input[name="notes"]').type('Pohiti, ker dobiš obiske');
    cy.get('button[name="submit"]').click();

    cy.get('input[name="title"]').should('have.value','');
    cy.visit('http://localhost:3000/tasks');

    cy.contains(id).closest('.task-card').within(()=>{
        cy.contains('Pospravljanje nametanih oblačil');
        cy.contains('10:00');
        cy.contains('12:00');
        cy.contains('personal');
        });

  })
})