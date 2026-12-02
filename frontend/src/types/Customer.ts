export interface Customer {
  CustomerID: string
  FirstName: string
  LastName: string
  DisplayName: string
  Email: string
}

export interface CustomerCreateInput {
  FirstName: string
  LastName: string
  DisplayName: string
  Email: string
  Password: string
  PasswordConfirmation: string
}
