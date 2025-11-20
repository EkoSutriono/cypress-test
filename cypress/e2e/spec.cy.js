describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://dev.partner.komerce.my.id/');

    // cy.getIframeBody('iframe[src="https://dev-partner-v2.komerce.my.id/login"]')
    //   .find('#username_email')
    //   .type('ihasone@gmail.com');

    cy.get('iframe', { timeout: 10000 })
    .its('0.contentDocument.body')
    .should('not.be.empty')
    .then(cy.wrap)
    .find('#username_email')
    .type('ihasone@gmail.com')
    .find('#password')
    .type('12345678a');

    // cy.insideIframe('#username_email').type('ihasone@gmail.com');
    // cy.insideIframe('#password"]').type('12345678a');

  })
})