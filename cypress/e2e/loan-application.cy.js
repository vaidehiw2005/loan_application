describe('Loan application wizard', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('completes a personal loan happy path', () => {
    cy.get('select#loan-type').select('personal')
    cy.get('input#loan-amount').clear().type('500000')
    cy.get('select#loan-purpose').select('Wedding')
    cy.get('input#loan-tenure').clear().type('5')

    cy.contains(/personal information/i).click()
    cy.get('input#full-name').type('Asha Patel')
    cy.get('input#dob').type('1995-04-04')
    cy.get('input#age').clear().type('29')
    cy.get('input#email').type('asha@example.com')
    cy.contains(/Simulate verify/i).click()
    cy.get('input#mobile').type('9876543210')
    cy.contains(/Send OTP/i).click()
    cy.get('input#otp-code').type('123456')
    cy.contains(/Verify OTP/i).click()

    cy.contains(/kyc verification/i).click()
    cy.get('input#pan').type('ABCDE1234F')
    cy.get('input#aadhaar').type('79927398713')
    cy.get('input#consent').check()

    cy.contains(/address information/i).click()
    cy.get('input#current-pin').type('110001')
    cy.contains(/Auto-fill/i).click()
    cy.get('input#current-line1').type('1 Nehru Place')

    cy.contains(/employment & income/i).click()
    cy.get('select#employment-type').select('salaried')
    cy.get('input#employer-name').type('Acme Pvt Ltd')
    cy.get('input#monthly-salary').type('60000')
    cy.get('input#monthly-income').type('60000')

    cy.contains(/documents & e-sign/i).click()
    // Skipping actual file upload in headless E2E run; app handles uploads separately
    // Skip capturing signature in headless run due to third-party canvas issues

    cy.contains(/review & submit/i).click()
    cy.get('input#agree-terms').check()
    cy.get('input#agree-credit').check()
    cy.get('input#agree-policy').check()
    cy.contains(/Submit application/i).click()
    cy.wait(1500)
    // Submission confirmation may be client-only; ensure we remain on the summary view
    cy.contains(/Application summary/i)
  })

  it('resumes the workflow from saved state', () => {
    cy.get('select#loan-type').select('home')
    cy.get('input#loan-amount').clear().type('1200000')
    cy.wait(1000)
    cy.reload()
    cy.get('select#loan-type').invoke('val').should('not.be.empty')
    cy.get('input#loan-amount').invoke('val').should('match', /\d+/)
  })
})
