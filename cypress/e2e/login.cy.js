describe('template spec', () => {
  const iframeSelector = 'iframe[src="https://module-auth.komerce.id/login"]';

  beforeEach(() => {
    cy.visit('https://partner.komerce.id/');
  });

  it('validates login flow', () => {
    cy.getIframeBody(iframeSelector)
      .find('#username_email')
      .type('tunjungmuli@gmail.com');

    cy.getIframeBody(iframeSelector)
      .find('.ant-form-item-explain-error')
      .should('be.visible', { timeout: 12000 })
      .and('have.text', 'Email belum terdaftar');

    cy.getIframeBody(iframeSelector)
      .find('#username_email')
      .clear()
      .type('fenali593@gmail.com');
    
    cy.getIframeBody(iframeSelector)
      .find('.ant-form-item-explain-error')
      .should('not.exist');

    cy.getIframeBody(iframeSelector)
      .find('#password')
      .type('12345678a');
    
    cy.getIframeBody(iframeSelector)
      .find('.ant-modal-confirm-error')
      .should('not.exist')

    cy.getIframeBody(iframeSelector)
      .find('button[type="submit"]')
      .click();
    
    cy.getIframeBody(iframeSelector)
      .find('.ant-form-item-explain-error')
      .should('not.exist');

    cy.get('.text-4xl.font-semibold')
      .should('be.visible')
      .and('contain.text', 'Dashboard');
    
  });
});
