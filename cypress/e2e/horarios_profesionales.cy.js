
// Configuración de horarios de Profesionales a partir del archivo JSON

describe("Configuración de horarios profesionales", () => {

  it("debería configurar los horarios de todos los profesionales", () => {

    cy.viewport(1280, 900);

    cy.fixture("horarios_profesionales").then((profesionales) => {

      cy.env(["professionalInitialPassword"]).then((env) => {

        profesionales.forEach((profesional) => {

          // Iniciar sesión
          cy.visit("/ingresar");

          cy.get("#email").type(profesional.email);

          cy.get("#password").type(
            env.professionalInitialPassword,
            { log: false }
          );

          cy.contains("button", "Ingresar").click();

          cy.url().should("include", "/mi-perfil");

          // Acceder a los horarios
          cy.visit("/profesional/horarios");
          cy.url().should("include", "/profesional/horarios");

          // Configurar los días y sus franjas
          profesional.dias.forEach((dia) => {

            const checkbox = `input[aria-label="Habilitar ${dia.nombre}"]`;

            cy.get(checkbox).then(($checkbox) => {
              if (!$checkbox.is(":checked")) {
                cy.wrap($checkbox).check({ force: true });
              }
            });

            dia.franjas.forEach((franja, index) => {

              // Agregar franjas adicionales cuando corresponda
              if (index > 0) {

                const selector =
                  `input[aria-label="${dia.nombre}, franja ${index + 1}, desde"]`;

                cy.get("body").then(($body) => {
                  if ($body.find(selector).length === 0) {
                    cy.get(`button[aria-label="Agregar franja a ${dia.nombre}"]`)
                      .click();
                  }
                });

              }

              const numeroFranja = index + 1;

              // Completar horario desde
              cy.get(
                `input[aria-label="${dia.nombre}, franja ${numeroFranja}, desde"]`
              ).clear().type(franja.desde);

              // Completar horario hasta
              cy.get(
                `input[aria-label="${dia.nombre}, franja ${numeroFranja}, hasta"]`
              ).clear().type(franja.hasta);

            });

          });

          // Verificar que se hayan detectado cambios
          cy.contains("button", "Guardar horario").should("be.enabled");

          // Guardar cambios
          cy.contains("button", "Guardar horario").click();

          // Verificar que se hayan guardado los cambios
          cy.contains("button", "Guardar horario").should("be.disabled");

          // Cerrar sesión
          cy.contains("button", "Cerrar sesión").should("be.visible").click();

          cy.url().should("include", "/ingresar");

        });

      });

    });

  });

});
