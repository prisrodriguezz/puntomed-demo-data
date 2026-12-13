// Script de prueba incial

describe("PuntoMed - Verificacion inicial", () => {
  it.skip("deberia cargar la pagina principal", () => {
    cy.visit("/");

    cy.get("body").should("be.visible");
  });
});


describe("PuntoMed - Inicio de sesion", () => {
  it.skip("deberia ingresar al sistema como administrador", () => {
    cy.visit("/ingresar");

    cy.env(["adminEmail", "adminPassword"]).then((env) => {
        cy.get("#email").should("be.visible").type(env.adminEmail);

        cy.get("#password").should("be.visible").type(env.adminPassword, { log: false });

        cy.contains("button", "Ingresar").click();

        // Verificamos que el formulario de login desaparezca.
        cy.get("#email").should("not.exist");
    });
  });
});


describe("PuntoMed - Gestión de establecimientos", () => {
  it.skip("debería registrar un establecimiento correctamente", () => {

    // Iniciar sesión
    cy.visit("/ingresar");

    cy.env(["adminEmail", "adminPassword"]).then((env) => {
      cy.get("#email").type(env.adminEmail);
      cy.get("#password").type(env.adminPassword, { log: false });
      cy.contains("button", "Ingresar").click();

      // Esperar el acceso al panel
      cy.get("#email").should("not.exist");

      // Entrar a Establecimientos
      cy.contains("button", "Establecimientos").click();

      // Abrir formulario
      cy.contains("button", "Agregar registro").click();

      // Completar formulario
      cy.get("input[maxlength='200']").type("Centro Médico del Parque");

      cy.get("select").select("Corrientes, Corrientes");

      cy.get("input[maxlength='250']").type("Av. del Parque 1250");

      cy.get("input[type='tel']").type("+54 379 000-0010");

      cy.get("input[type='email']").type("contacto@parque.puntomed.example");

      cy.contains("label", "Declara guardia de 24 hs").find("input[type='checkbox']").check();

      // Guardar
      cy.contains("button", "Guardar").click();

      // Verificar el registro
      cy.contains("Centro Médico del Parque").should("be.visible");
    });
  });
});


describe("PuntoMed - Registro de profesionales", () => {
  it("debería registrar un profesional correctamente", () => {

    // Iniciar sesión como administrador
    cy.visit("/ingresar");

    cy.env(["adminEmail", "adminPassword", "professionalInitialPassword"])
      .then((env) => {

        cy.get("#email").type(env.adminEmail);
        cy.get("#password").type(env.adminPassword, { log: false });
        cy.contains("button", "Ingresar").click();

        cy.get("#email").should("not.exist");

        // Acceder a profesionales
        cy.visit("/admin/profesionales");

        // Abrir formulario
        cy.contains("button", "Crear profesional").click();

        // Completar datos personales y de acceso
        cy.get('input[name="name"]').type("Dra. Valeria Benítez");

        cy.get('input[name="email"]').type("valeria.benitez@puntomed.example");

        cy.get('input[name="password"]').type(env.professionalInitialPassword, { log: false });

        cy.get('input[name="confirmation"]').type(env.professionalInitialPassword, { log: false });

        // Contacto público
        cy.get('input[name="contact"]').type("+54 379 000-0020");

        // Especialidad
        cy.get('select[name="specialtyId"]').select("Cardiología");

        // Establecimiento
        cy.get('select[name="establishmentId"]').select("Centro Médico del Parque");

        // Atención particular
        cy.get('input[name="acceptsPrivateCare"]').check();

        // Guardar profesional
        cy.contains("button", "Guardar profesional").click();

        // Comprobar registro
        cy.contains("Dra. Valeria Benítez").should("be.visible");
      });
  });
});
