describe('Agencia de Viajes - Flujos E2E', () => {
    it('1. Navega desde la página de inicio hacia el catálogo de destinos', () => {
        cy.visit('/');
        cy.contains(/planifica tu próximo viaje/i).should('be.visible');
        cy.contains('a', /explorar destinos/i).click();

        cy.url().should('include', '/destinos');
        cy.contains('h1', /destinos/i).should('be.visible');
        cy.contains(/parís/i).should('be.visible');
    });

    it('2. Filtra destinos por país desde el selector', () => {
        cy.visit('/');
        cy.contains('a', /explorar destinos/i).click();
        cy.contains(/parís/i).should('be.visible');

        cy.get('select').select('Francia');
        cy.contains(/parís/i).should('be.visible');
        cy.contains(/cusco/i).should('not.exist');
    });

    it('3. Selecciona vuelo y hotel en un destino, visualiza el Resumen del viaje y lo limpia', () => {
        cy.visit('/');
        cy.contains('a', /explorar destinos/i).click();
        cy.get('a[href="#/destinos/paris"]').click();

        cy.contains('h1', /parís/i).should('be.visible');
        cy.contains('button', /seleccionar vuelo/i).first().click();
        cy.contains(/resumen del viaje/i).should('be.visible');

        cy.contains('button', /^hoteles$/i).click();
        cy.contains('button', /seleccionar hotel/i).first().click();
        cy.contains(/total estimado/i).should('be.visible');

        cy.contains('button', /limpiar selección/i).click();
        cy.contains(/resumen del viaje/i).should('not.exist');
    });

    it('4. Simula un error de red en GraphQL y recupera los vuelos al desactivar', () => {
        cy.visit('/');
        cy.contains('a', /explorar destinos/i).click();
        cy.get('a[href="#/destinos/paris"]').click();

        cy.contains('h1', /parís/i).should('be.visible');
        cy.contains('label', /simular error/i).find('input[type="checkbox"]').check();
        cy.contains(/error de red simulado en graphql/i).should('be.visible');

        cy.contains('label', /simular error/i).find('input[type="checkbox"]').uncheck();
        cy.contains(/air france/i).should('be.visible');
    });
});