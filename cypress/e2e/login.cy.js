describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://student.amikompurwokerto.ac.id/')
  })
})



describe("Login Student", () => {
  beforeEach(() => {
    cy.visit("https://student.amikompurwokerto.ac.id/")
  })

  it("allows users to subscribe to the email list", () => {
    cy.get("#exampleInputEmail1").type("tom@aol.com")
    cy.get("#exampleInputPassword1").type("1111")
    cy.get(".btn").click()
    cy.get(".msg > div").should("be.visible").contains("PASSWORD ANDA!")
  })
})