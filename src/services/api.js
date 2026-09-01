const API_BASE_URL = "http://localhost:3001";

// Helper for error handling
async function handleResponse(response, defaultErrorMessage = "Network request failed") {
  if (!response.ok) {
    let errMessage = defaultErrorMessage;
    try {
      const errorData = await response.json();
      if (errorData && errorData.error) {
        errMessage = errorData.error;
      }
    } catch {
      // Body is not JSON
    }
    throw new Error(errMessage);
  }
  if (response.status === 204) {
    return { success: true };
  }
  return await response.json();
}

// ====================================================
// USERS API
// ====================================================

export async function getUsers() {
  const response = await fetch(`${API_BASE_URL}/users`);
  return handleResponse(response, "Failed to load users");
}

export async function getUser(id) {
  const response = await fetch(`${API_BASE_URL}/users/${id}`);
  return handleResponse(response, `Failed to load user ${id}`);
}

export async function createUser(userData) {
  const response = await fetch(`${API_BASE_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return handleResponse(response, "Failed to create user");
}

// Alias for registration
export const registerUser = createUser;

export async function updateUser(id, updates) {
  const response = await fetch(`${API_BASE_URL}/users/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });
  return handleResponse(response, `Failed to update user ${id}`);
}

export async function deleteUser(id) {
  const response = await fetch(`${API_BASE_URL}/users/${id}`, {
    method: "DELETE",
  });
  return handleResponse(response, `Failed to delete user ${id}`);
}

export async function checkEmailExists(email) {
  const response = await fetch(`${API_BASE_URL}/users?email=${encodeURIComponent(email.trim())}`);
  return handleResponse(response, "Failed to check email");
}

export async function loginUser(email, password) {
  const response = await fetch(
    `${API_BASE_URL}/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
  );
  return handleResponse(response, "Login request failed");
}

// ====================================================
// COMPANIES API (Exactly 4 Companies)
// ====================================================

export async function getCompanies() {
  const response = await fetch(`${API_BASE_URL}/companies`);
  return handleResponse(response, "Failed to load companies");
}

export async function getCompanyById(id) {
  const response = await fetch(`${API_BASE_URL}/companies/${id}`);
  return handleResponse(response, `Failed to load company ${id}`);
}

// Alias
export const getCompany = getCompanyById;

// ====================================================
// DESIGNS API
// ====================================================

export async function getDesigns(category) {
  const url = category
    ? `${API_BASE_URL}/designs?category=${encodeURIComponent(category)}`
    : `${API_BASE_URL}/designs`;
  const response = await fetch(url);
  return handleResponse(response, "Failed to load designs");
}

export async function getDesignById(id) {
  const response = await fetch(`${API_BASE_URL}/designs/${id}`);
  return handleResponse(response, `Failed to load design ${id}`);
}

// Alias
export const getDesign = getDesignById;

// ====================================================
// MATERIALS API (Wood, Glass, Paint)
// ====================================================

export async function getMaterials() {
  const response = await fetch(`${API_BASE_URL}/materials`);
  return handleResponse(response, "Failed to load materials");
}

export async function getMaterialById(id) {
  const response = await fetch(`${API_BASE_URL}/materials/${id}`);
  return handleResponse(response, `Failed to load material ${id}`);
}

// Alias
export const getMaterial = getMaterialById;

export async function getMaterialsByCategory(category) {
  const response = await fetch(`${API_BASE_URL}/materials?category=${encodeURIComponent(category)}`);
  return handleResponse(response, `Failed to load materials for category: ${category}`);
}

// ====================================================
// BOOKINGS API
// ====================================================

export async function getBookings(userId) {
  const url = userId
    ? `${API_BASE_URL}/bookings?userId=${encodeURIComponent(userId)}`
    : `${API_BASE_URL}/bookings`;
  const response = await fetch(url);
  return handleResponse(response, "Failed to load bookings");
}

export async function getBooking(id) {
  const response = await fetch(`${API_BASE_URL}/bookings/${id}`);
  return handleResponse(response, `Failed to load booking details for ID ${id}`);
}

export async function createBooking(data) {
  const response = await fetch(`${API_BASE_URL}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse(response, "Failed to create booking");
}

export async function updateBooking(id, updates) {
  const response = await fetch(`${API_BASE_URL}/bookings/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });
  return handleResponse(response, `Failed to update booking status for ID ${id}`);
}

export async function deleteBooking(id) {
  const response = await fetch(`${API_BASE_URL}/bookings/${id}`, {
    method: "DELETE",
  });
  return handleResponse(response, `Failed to delete booking ID ${id}`);
}

// ====================================================
// REVIEWS API
// ====================================================

export async function getReviews(companyId) {
  const url = companyId
    ? `${API_BASE_URL}/reviews?companyId=${encodeURIComponent(companyId)}`
    : `${API_BASE_URL}/reviews`;
  const response = await fetch(url);
  return handleResponse(response, "Failed to load reviews");
}

// Alias
export const getReviewsByCompany = (companyId) => getReviews(companyId);

export async function createReview(data) {
  const response = await fetch(`${API_BASE_URL}/reviews`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse(response, "Failed to post review");
}

// Alias
export const addReview = createReview;

export async function updateReview(id, updates) {
  const response = await fetch(`${API_BASE_URL}/reviews/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });
  return handleResponse(response, `Failed to update review ID ${id}`);
}

export async function deleteReview(id) {
  const response = await fetch(`${API_BASE_URL}/reviews/${id}`, {
    method: "DELETE",
  });
  return handleResponse(response, `Failed to delete review ID ${id}`);
}

// ====================================================
// WISHLIST API
// ====================================================

export async function getWishlist(userId) {
  const url = userId
    ? `${API_BASE_URL}/wishlist?userId=${encodeURIComponent(userId)}`
    : `${API_BASE_URL}/wishlist`;
  const response = await fetch(url);
  return handleResponse(response, "Failed to load saved designs");
}

export async function addWishlist(data) {
  const response = await fetch(`${API_BASE_URL}/wishlist`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse(response, "Failed to save design to wishlist");
}

// Alias
export const addWishlistItem = addWishlist;

export async function removeWishlist(id) {
  const response = await fetch(`${API_BASE_URL}/wishlist/${id}`, {
    method: "DELETE",
  });
  return handleResponse(response, `Failed to remove design from wishlist (ID ${id})`);
}

// Alias
export const deleteWishlistItem = removeWishlist;
