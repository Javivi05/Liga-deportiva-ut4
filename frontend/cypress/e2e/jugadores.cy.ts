describe('Jugadores E2E', () => {

  beforeEach(() => {
    cy.intercept('GET', 'http://localhost:8080/api/jugadores', { fixture: 'jugadores.json' }).as('getJugadores');
    cy.visit('http://localhost:4200');
  });

  it('carga la pagina principal correctamente', () => {
    cy.url().should('include', 'localhost:4200');
    cy.get('body').should('be.visible');
  });

  it('navega a la seccion de jugadores', () => {
    cy.contains('Jugadores').click();
    cy.url().should('include', 'jugadores');
  });

  it('muestra el listado de jugadores', () => {
    cy.visit('http://localhost:4200/jugadores');
    cy.wait('@getJugadores');
    cy.get('.jugador').should('have.length.greaterThan', 0);
  });

  it('filtra jugadores por nombre', () => {
    cy.visit('http://localhost:4200/jugadores');
    cy.wait('@getJugadores');
    cy.get('input[placeholder="Buscar jugador..."]').type('Mario');
    cy.get('.jugador').each(jugador => {
      cy.wrap(jugador).contains('Mario');
    });
  });

  it('muestra error controlado con ruta inexistente', () => {
    cy.visit('http://localhost:4200/pagina-que-no-existe', { failOnStatusCode: false });
    cy.get('body').should('be.visible');
  });

});