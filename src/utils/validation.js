export function isValidPhone(phone) {
  return phone === '' || /^0[0-9]{9}$/.test(phone)
}
