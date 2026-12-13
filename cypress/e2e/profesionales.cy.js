// Carga de profesionales a partir del archivo JSON

describe("PuntoMed - Carga de profesionales", () => {
  it("debería registrar los profesionales de demostración", () => {

    // Iniciar sesión
    cy.visit("/ingresar");

    cy.env([
      "adminEmail",
      "adminPassword",
      "professionalInitialPassword"
    ]).then((env) => {

      cy.get("#email").type(env.adminEmail);
      cy.get("#password").type(env.adminPassword, { log: false });
      cy.contains("button", "Ingresar").click();

      cy.get("#email").should("not.exist");

      // Cargar los datos del archivo JSON
      cy.fixture("profesionales").then((profesionales) => {

        profesionales.forEach((profesional) => {

          // Abrir formulario
          cy.visit("/admin/profesionales");
          cy.contains("button", "Crear profesional").click();

          // Datos de acceso
          cy.get('input[name="name"]')
            .type(profesional.nombre);

          cy.get('input[name="email"]')
            .type(profesional.email);

          cy.get('input[name="password"]')
            .type(env.professionalInitialPassword, { log: false });

          cy.get('input[name="confirmation"]')
            .type(env.professionalInitialPassword, { log: false });

          // Contacto
          cy.get('input[name="contact"]')
            .type(profesional.contacto);

          // Especialidad y establecimiento
          cy.get('select[name="specialtyId"]')
            .select(profesional.especialidad);

          cy.get('select[name="establishmentId"]')
            .select(profesional.establecimiento);

          // Abrir selector de coberturas
          cy.get('button[aria-haspopup="true"]').click();

          // Seleccionar cada cobertura
          cy.wrap(profesional.coberturas).each((cobertura) => {
            cy.contains("label", cobertura)
              .find('input[name="coverageIds"]')
              .check({ force: true });
          });

          // Cerrar selector
          cy.get('button[aria-haspopup="true"]').click();

          // Atención particular
          if (profesional.particular) {
            cy.get('input[name="acceptsPrivateCare"]')
              .check();
          }

          // Guardar
          cy.contains("button", "Guardar profesional").click();

          // Verificar creación
          cy.contains(`${profesional.nombre} se creó sin publicar`)
            .should("be.visible");
        });
      });
    });
  });
});
