import { designsData } from '../data/designs';
import { companiesList } from '../data/companiesData';
import { allMaterials, woodMaterials, glassMaterials, paintMaterials } from '../data/materials';

const API_BASE_URL = "http://localhost:3001";

// Helper for error handling on successful HTTP calls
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
// LOCAL STORAGE HELPERS FOR OFFLINE RESILIENCE
// ====================================================
function getStorage(key, fallback = []) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn(`LocalStorage write error for ${key}:`, err);
  }
}

// Initial demo bookings if none exist
const INITIAL_BOOKINGS = [
  {
    id: "b_demo_1",
    bookingId: "b_demo_1",
    userId: "user_demo",
    userName: "Alex Johnson",
    userEmail: "alex@example.com",
    companyId: "c1",
    companyName: "Livspace",
    service: "Full Home Interior",
    date: "2026-09-15",
    time: "10:30 AM",
    status: "Confirmed",
    notes: "Living room & kitchen modern makeover",
    createdAt: new Date().toISOString()
  }
];

// ====================================================
// USERS API
// ====================================================

export async function getUsers() {
  try {
    const response = await fetch(`${API_BASE_URL}/users`);
    return await handleResponse(response, "Failed to load users");
  } catch {
    return getStorage('interior_users', []);
  }
}

export async function getUser(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/users/${id}`);
    return await handleResponse(response, `Failed to load user ${id}`);
  } catch {
    const users = getStorage('interior_users', []);
    const user = users.find((u) => String(u.id) === String(id));
    if (!user) throw new Error(`User with ID ${id} not found`);
    return user;
  }
}

export async function createUser(userData) {
  try {
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    return await handleResponse(response, "Failed to create user");
  } catch {
    const users = getStorage('interior_users', []);
    const existing = users.find(
      (u) => u.email && u.email.toLowerCase() === (userData.email || '').trim().toLowerCase()
    );
    if (existing) {
      throw new Error("An account with this email already exists.");
    }
    const newUser = {
      id: userData.id || `user_${Date.now()}`,
      name: userData.name || userData.fullName || 'User',
      fullName: userData.fullName || userData.name || 'User',
      email: (userData.email || '').trim(),
      phone: userData.phone || '',
      password: userData.password || '',
      role: userData.role || 'user',
      createdAt: userData.createdAt || new Date().toISOString(),
    };
    users.push(newUser);
    setStorage('interior_users', users);
    return newUser;
  }
}

export const registerUser = createUser;

export async function updateUser(id, updates) {
  try {
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    return await handleResponse(response, `Failed to update user ${id}`);
  } catch {
    const users = getStorage('interior_users', []);
    const index = users.findIndex((u) => String(u.id) === String(id));
    if (index === -1) throw new Error(`User with ID ${id} not found`);
    const updated = { ...users[index], ...updates, id: users[index].id };
    users[index] = updated;
    setStorage('interior_users', users);
    return updated;
  }
}

export async function deleteUser(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
      method: "DELETE",
    });
    return await handleResponse(response, `Failed to delete user ${id}`);
  } catch {
    const users = getStorage('interior_users', []);
    const filtered = users.filter((u) => String(u.id) !== String(id));
    setStorage('interior_users', filtered);
    return { success: true };
  }
}

export async function checkEmailExists(email) {
  try {
    const response = await fetch(`${API_BASE_URL}/users?email=${encodeURIComponent(email.trim())}`);
    return await handleResponse(response, "Failed to check email");
  } catch {
    const users = getStorage('interior_users', []);
    const match = users.filter(
      (u) => u.email && u.email.toLowerCase() === email.trim().toLowerCase()
    );
    return match;
  }
}

export async function loginUser(email, password) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
    );
    return await handleResponse(response, "Login request failed");
  } catch {
    const users = getStorage('interior_users', []);
    const matched = users.filter(
      (u) =>
        u.email &&
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password
    );
    if (matched.length === 0) {
      // Create or return demo user session if default demo credentials
      if (email.toLowerCase() === 'demo@interiorspace.com') {
        const demoUser = {
          id: 'user_demo',
          name: 'Demo User',
          fullName: 'Demo User',
          email: 'demo@interiorspace.com',
          role: 'user'
        };
        return [demoUser];
      }
    }
    return matched;
  }
}

// ====================================================
// COMPANIES API (Exactly 4 Companies)
// ====================================================

export async function getCompanies() {
  try {
    const response = await fetch(`${API_BASE_URL}/companies`);
    return await handleResponse(response, "Failed to load companies");
  } catch {
    return companiesList;
  }
}

export async function getCompanyById(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/companies/${id}`);
    return await handleResponse(response, `Failed to load company ${id}`);
  } catch {
    const company = companiesList.find((c) => String(c.id) === String(id));
    if (!company) throw new Error(`Company with ID ${id} not found`);
    return company;
  }
}

export const getCompany = getCompanyById;

// ====================================================
// DESIGNS API
// ====================================================

export async function getDesigns(category) {
  try {
    const url = category && category !== 'All'
      ? `${API_BASE_URL}/designs?category=${encodeURIComponent(category)}`
      : `${API_BASE_URL}/designs`;
    const response = await fetch(url);
    return await handleResponse(response, "Failed to load designs");
  } catch {
    if (category && category !== 'All') {
      return designsData.filter(
        (d) => d.category && d.category.toLowerCase() === category.toLowerCase()
      );
    }
    return designsData;
  }
}

export async function getDesignById(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/designs/${id}`);
    return await handleResponse(response, `Failed to load design ${id}`);
  } catch {
    const design = designsData.find((d) => String(d.id) === String(id));
    if (!design) throw new Error(`Design with ID ${id} not found`);
    return design;
  }
}

export const getDesign = getDesignById;

// ====================================================
// MATERIALS API (Wood, Glass, Paint)
// ====================================================

export async function getMaterials() {
  try {
    const response = await fetch(`${API_BASE_URL}/materials`);
    return await handleResponse(response, "Failed to load materials");
  } catch {
    return allMaterials;
  }
}

export async function getMaterialById(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/materials/${id}`);
    return await handleResponse(response, `Failed to load material ${id}`);
  } catch {
    const material = allMaterials.find((m) => String(m.id) === String(id));
    if (!material) throw new Error(`Material with ID ${id} not found`);
    return material;
  }
}

export const getMaterial = getMaterialById;

export async function getMaterialsByCategory(category) {
  try {
    const response = await fetch(`${API_BASE_URL}/materials?category=${encodeURIComponent(category)}`);
    return await handleResponse(response, `Failed to load materials for category: ${category}`);
  } catch {
    const cat = (category || '').toLowerCase();
    if (cat === 'wood') return woodMaterials;
    if (cat === 'glass') return glassMaterials;
    if (cat === 'paint') return paintMaterials;
    return allMaterials.filter((m) => m.category && m.category.toLowerCase() === cat);
  }
}

// ====================================================
// BOOKINGS API
// ====================================================

export async function getBookings(userId) {
  try {
    const url = userId
      ? `${API_BASE_URL}/bookings?userId=${encodeURIComponent(userId)}`
      : `${API_BASE_URL}/bookings`;
    const response = await fetch(url);
    return await handleResponse(response, "Failed to load bookings");
  } catch {
    const bookings = getStorage('interior_bookings', INITIAL_BOOKINGS);
    if (userId) {
      return bookings.filter((b) => String(b.userId) === String(userId) || b.userEmail === userId);
    }
    return bookings;
  }
}

export async function getBooking(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings/${id}`);
    return await handleResponse(response, `Failed to load booking details for ID ${id}`);
  } catch {
    const bookings = getStorage('interior_bookings', INITIAL_BOOKINGS);
    const booking = bookings.find((b) => String(b.id) === String(id) || String(b.bookingId) === String(id));
    if (!booking) throw new Error(`Booking with ID ${id} not found`);
    return booking;
  }
}

export async function createBooking(data) {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return await handleResponse(response, "Failed to create booking");
  } catch {
    const bookings = getStorage('interior_bookings', INITIAL_BOOKINGS);
    const newBooking = {
      id: data.id || data.bookingId || `booking_${Date.now()}`,
      bookingId: data.bookingId || data.id || `booking_${Date.now()}`,
      ...data,
      status: data.status || "Confirmed",
      createdAt: data.createdAt || new Date().toISOString()
    };
    bookings.unshift(newBooking);
    setStorage('interior_bookings', bookings);
    return newBooking;
  }
}

export async function updateBooking(id, updates) {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    return await handleResponse(response, `Failed to update booking status for ID ${id}`);
  } catch {
    const bookings = getStorage('interior_bookings', INITIAL_BOOKINGS);
    const index = bookings.findIndex((b) => String(b.id) === String(id) || String(b.bookingId) === String(id));
    if (index === -1) throw new Error(`Booking with ID ${id} not found`);
    const updated = { ...bookings[index], ...updates };
    bookings[index] = updated;
    setStorage('interior_bookings', bookings);
    return updated;
  }
}

export async function deleteBooking(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings/${id}`, {
      method: "DELETE",
    });
    return await handleResponse(response, `Failed to delete booking ID ${id}`);
  } catch {
    const bookings = getStorage('interior_bookings', INITIAL_BOOKINGS);
    const filtered = bookings.filter((b) => String(b.id) !== String(id) && String(b.bookingId) !== String(id));
    setStorage('interior_bookings', filtered);
    return { success: true };
  }
}

// ====================================================
// REVIEWS API
// ====================================================

export async function getReviews(companyId) {
  try {
    const url = companyId
      ? `${API_BASE_URL}/reviews?companyId=${encodeURIComponent(companyId)}`
      : `${API_BASE_URL}/reviews`;
    const response = await fetch(url);
    return await handleResponse(response, "Failed to load reviews");
  } catch {
    const reviews = getStorage('interior_reviews', []);
    if (companyId) {
      return reviews.filter((r) => String(r.companyId) === String(companyId));
    }
    return reviews;
  }
}

export const getReviewsByCompany = (companyId) => getReviews(companyId);

export async function createReview(data) {
  try {
    const response = await fetch(`${API_BASE_URL}/reviews`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return await handleResponse(response, "Failed to post review");
  } catch {
    const reviews = getStorage('interior_reviews', []);
    const newReview = {
      id: data.id || `rev_${Date.now()}`,
      ...data,
      createdAt: data.createdAt || new Date().toISOString()
    };
    reviews.unshift(newReview);
    setStorage('interior_reviews', reviews);
    return newReview;
  }
}

export const addReview = createReview;

export async function updateReview(id, updates) {
  try {
    const response = await fetch(`${API_BASE_URL}/reviews/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    return await handleResponse(response, `Failed to update review ID ${id}`);
  } catch {
    const reviews = getStorage('interior_reviews', []);
    const index = reviews.findIndex((r) => String(r.id) === String(id));
    if (index === -1) throw new Error(`Review with ID ${id} not found`);
    const updated = { ...reviews[index], ...updates };
    reviews[index] = updated;
    setStorage('interior_reviews', reviews);
    return updated;
  }
}

export async function deleteReview(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/reviews/${id}`, {
      method: "DELETE",
    });
    return await handleResponse(response, `Failed to delete review ID ${id}`);
  } catch {
    const reviews = getStorage('interior_reviews', []);
    const filtered = reviews.filter((r) => String(r.id) !== String(id));
    setStorage('interior_reviews', filtered);
    return { success: true };
  }
}

// ====================================================
// WISHLIST API
// ====================================================

export async function getWishlist(userId) {
  try {
    const url = userId
      ? `${API_BASE_URL}/wishlist?userId=${encodeURIComponent(userId)}`
      : `${API_BASE_URL}/wishlist`;
    const response = await fetch(url);
    return await handleResponse(response, "Failed to load saved designs");
  } catch {
    const wishlist = getStorage('interior_wishlist', []);
    if (userId) {
      return wishlist.filter((w) => String(w.userId) === String(userId));
    }
    return wishlist;
  }
}

export async function addWishlist(data) {
  try {
    const response = await fetch(`${API_BASE_URL}/wishlist`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return await handleResponse(response, "Failed to save design to wishlist");
  } catch {
    const wishlist = getStorage('interior_wishlist', []);
    const newItem = {
      id: data.id || `wish_${Date.now()}`,
      ...data,
      createdAt: data.createdAt || new Date().toISOString()
    };
    wishlist.push(newItem);
    setStorage('interior_wishlist', wishlist);
    return newItem;
  }
}

export const addWishlistItem = addWishlist;

export async function removeWishlist(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/wishlist/${id}`, {
      method: "DELETE",
    });
    return await handleResponse(response, `Failed to remove design from wishlist (ID ${id})`);
  } catch {
    const wishlist = getStorage('interior_wishlist', []);
    const filtered = wishlist.filter((w) => String(w.id) !== String(id));
    setStorage('interior_wishlist', filtered);
    return { success: true };
  }
}

export const deleteWishlistItem = removeWishlist;
