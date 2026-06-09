export function validateCheckoutForm(formData) {
  const errors = {}

  if (!formData.fullName || formData.fullName.trim().length < 2) {
    errors.fullName = 'Full name is required (min 2 characters)'
  }

  if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = 'A valid email address is required'
  }

  if (!formData.address || formData.address.trim().length < 5) {
    errors.address = 'Address is required (min 5 characters)'
  }

  if (!formData.city || formData.city.trim().length < 2) {
    errors.city = 'City is required'
  }

  if (!formData.pincode || !/^\d{6}$/.test(formData.pincode)) {
    errors.pincode = 'A valid 6-digit pincode is required'
  }

  return errors
}

export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function validatePassword(password) {
  return password.length >= 6
}

export function validateShopForm(formData) {
  const errors = {}

  if (!formData.name || formData.name.trim().length < 2 || formData.name.trim().length > 50) {
    errors.name = 'Shop name is required (2-50 characters)'
  }

  if (!formData.theme || formData.theme.trim().length < 2) {
    errors.theme = 'Theme is required (min 2 characters)'
  }

  if (!formData.description || formData.description.trim().length < 10) {
    errors.description = 'Description is required (min 10 characters)'
  }

  if (!formData.color || !/^#[0-9A-Fa-f]{6}$/.test(formData.color)) {
    errors.color = 'A valid hex color is required (e.g. #1a1a2e)'
  }

  return errors
}

export function validateProductForm(formData) {
  const errors = {}

  if (!formData.shopId) {
    errors.shopId = 'Please select a shop'
  }

  if (!formData.name || formData.name.trim().length < 2 || formData.name.trim().length > 100) {
    errors.name = 'Product name is required (2-100 characters)'
  }

  if (!formData.description || formData.description.trim().length < 10) {
    errors.description = 'Description is required (min 10 characters)'
  }

  if (!formData.price || formData.price <= 0) {
    errors.price = 'Price must be greater than 0'
  }

  if (formData.stock === undefined || formData.stock < 0) {
    errors.stock = 'Stock must be 0 or greater'
  }

  if (!formData.shelfPosition || formData.shelfPosition < 1 || formData.shelfPosition > 12) {
    errors.shelfPosition = 'Shelf position must be between 1 and 12'
  }

  return errors
}
