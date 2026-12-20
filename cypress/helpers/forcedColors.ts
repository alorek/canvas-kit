export const emulateForcedColors = (active: boolean) =>
  cy.then(() =>
    Cypress.automation('remote:debugger:protocol', {
      command: 'Emulation.setEmulatedMedia',
      params: {
        features: [{name: 'forced-colors', value: active ? 'active' : 'none'}],
      },
    })
  );
