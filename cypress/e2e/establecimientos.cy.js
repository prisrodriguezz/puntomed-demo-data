// Carga de establecimientos a partir del archivo JSON


describe("PuntoMed - Carga de establecimientos", () => {
  it("debería registrar los establecimientos de demostración", () => {
    cy.visit("/ingresar");

    cy.env(["adminEmail", "adminPassword"]).then((env) => {
      cy.get("#email").type(env.adminEmail);
      cy.get("#password").type(env.adminPassword, { log: false });
      cy.contains("button", "Ingresar").click();

      cy.get("#email").should("not.exist");

      cy.fixture("establecimientos").then((establecimientos) => {
        establecimientos.forEach((establecimiento) => {
          cy.contains("button", "Establecimientos").click();

          cy.contains("button", "Agregar registro").click();

          cy.get("input[maxlength='200']")
            .type(establecimiento.nombre);

          cy.get("select")
            .select(establecimiento.localidad);

          cy.get("input[maxlength='250']")
            .type(establecimiento.direccion);

          cy.get("input[type='tel']")
            .type(establecimiento.telefono);

          if (establecimiento.email) {
            cy.get("input[type='email']")
              .type(establecimiento.email);
          }

          if (establecimiento.guardia24h) {
            cy.contains("label", "Declara guardia de 24 hs")
              .find("input[type='checkbox']")
              .check();
          }

          cy.contains("button", "Guardar").click();

          cy.contains(establecimiento.nombre)
            .should("be.visible");
        });
      });
    });
  });
});
