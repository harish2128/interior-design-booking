import { designsData as localDesigns } from "../data/designs";
import { allMaterials as localMaterials } from "../data/materials";
import { companiesList as localCompanies } from "../data/companiesData";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

// Helper to get generic error message
const getGenericError = () => new Error("Something went wrong. Please try again.");

// ----------------------------------------------------
// COMPANIES
// ----------------------------------------------------

export async function getCompanies() {
  try {
    const response = await fetch(`${API_BASE_URL}/companies`);
    if (!response.ok) throw new Error("Failed to load companies");
    return await response.json();
  } catch (error) {
    console.warn("JSON Server unavailable. Using local companies data.", error);
    return localCompanies;
  }
}

export async function getCompany(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/companies/${id}`);
    if (!response.ok) throw new Error("Failed to load company");
    return await response.json();
  } catch (error) {
    console.warn(`JSON Server unavailable. Using local company data for ID ${id}.`, error);
    const company = localCompanies.find(c => String(c.id) === String(id));
    if (!company) throw getGenericError();
    return company;
  }
}

// ----------------------------------------------------
// DESIGNS
// ----------------------------------------------------

export async function getDesigns() {
  try {
    const response = await fetch(`${API_BASE_URL}/designs`);
    if (!response.ok) throw new Error("Failed to load designs");
    return await response.json();
  } catch (error) {
    console.warn("JSON Server unavailable. Using local design data.", error);
    return localDesigns;
  }
}

export async function getDesign(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/designs/${id}`);
    if (!response.ok) throw new Error("Failed to load design");
    return await response.json();
  } catch (error) {
    console.warn(`JSON Server unavailable. Using local design data for ID ${id}.`, error);
    const design = localDesigns.find(d => String(d.id) === String(id));
    if (!design) throw getGenericError();
    return design;
  }
}

// ----------------------------------------------------
// MATERIALS
// ----------------------------------------------------

export async function getMaterials() {
  try {
    const response = await fetch(`${API_BASE_URL}/materials`);
    if (!response.ok) throw new Error("Failed to load materials");
    return await response.json();
  } catch (error) {
    console.warn("JSON Server unavailable. Using local materials data.", error);
    return localMaterials;
  }
}

export async function getMaterial(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/materials/${id}`);
    if (!response.ok) throw new Error("Failed to load material");
    return await response.json();
  } catch (error) {
    console.warn(`JSON Server unavailable. Using local material data for ID ${id}.`, error);
    const material = localMaterials.find(m => String(m.id) === String(id));
    if (!material) throw getGenericError();
    return material;
  }
}

export async function getMaterialsByCategory(category) {
  try {
    const response = await fetch(`${API_BASE_URL}/materials?category=${category}`);
    if (!response.ok) throw new Error(`Failed to load materials for category: ${category}`);
    return await response.json();
  } catch (error) {
    console.warn(`JSON Server unavailable. Fetching materials for category ${category} from local fallback.`, error);
    return localMaterials.filter(
      (m) => String(m.category).toLowerCase() === String(category).toLowerCase()
    );
  }
}

// ----------------------------------------------------
// BOOKINGS (localStorage: interiorspace_bookings)
// ----------------------------------------------------

export async function getBookings() {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings`);
    if (!response.ok) throw new Error("Failed to load bookings");
    return await response.json();
  } catch (error) {
    console.warn("JSON Server unavailable. Reading bookings from localStorage.", error);
    try {
      const existingRaw = localStorage.getItem('interiorspace_bookings');
      return existingRaw ? JSON.parse(existingRaw) : [];
    } catch (lsError) {
      console.error("Failed to read bookings from localStorage", lsError);
      return [];
    }
  }
}

export async function getBooking(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings/${id}`);
    if (!response.ok) throw new Error("Failed to load booking details");
    return await response.json();
  } catch (error) {
    console.warn(`JSON Server unavailable. Fetching booking ID ${id} from localStorage.`, error);
    try {
      const existingRaw = localStorage.getItem('interiorspace_bookings');
      const bookings = existingRaw ? JSON.parse(existingRaw) : [];
      const booking = bookings.find(b => String(b.id) === String(id));
      if (!booking) throw getGenericError();
      return booking;
    } catch (lsError) {
      console.error(lsError);
      throw getGenericError();
    }
  }
}

export async function createBooking(data) {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Failed to create booking");
    return await response.json();
  } catch (error) {
    console.warn("JSON Server unavailable. Creating booking in localStorage.", error);
    const bookingId = "BK-" + Math.floor(100000 + Math.random() * 900000);
    const newBooking = {
      id: data.id || Math.floor(1000 + Math.random() * 9000),
      bookingId: data.bookingId || bookingId,
      userId: data.userId || '',
      companyId: data.companyId,
      companyName: data.companyName,
      design: data.design || data.designCategory || null,
      materials: data.materials || [],
      propertyType: data.propertyType,
      projectType: data.projectType,
      budget: data.budget,
      city: data.city,
      description: data.description || "",
      preferredDate: data.preferredDate || data.date,
      preferredTime: data.preferredTime || data.time,
      customerName: data.customerName || data.fullName,
      email: data.email,
      phone: data.phone,
      status: "Confirmed",
      createdAt: new Date().toISOString()
    };
    try {
      const existingRaw = localStorage.getItem('interiorspace_bookings');
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      if (!existing.some(b => String(b.id) === String(newBooking.id))) {
        existing.unshift(newBooking);
        localStorage.setItem('interiorspace_bookings', JSON.stringify(existing));
      }
    } catch (lsError) {
      console.error("Failed to save booking to localStorage", lsError);
      throw getGenericError();
    }
    return newBooking;
  }
}

export async function updateBooking(id, updates) {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updates),
    });
    if (!response.ok) throw new Error("Failed to update booking status");
    return await response.json();
  } catch (error) {
    console.warn(`JSON Server unavailable. Updating booking ID ${id} in localStorage.`, error);
    try {
      const existingRaw = localStorage.getItem('interiorspace_bookings');
      const bookings = existingRaw ? JSON.parse(existingRaw) : [];
      const idx = bookings.findIndex(b => String(b.id) === String(id));
      if (idx !== -1) {
        bookings[idx] = { ...bookings[idx], ...updates };
        localStorage.setItem('interiorspace_bookings', JSON.stringify(bookings));
        return bookings[idx];
      }
      throw getGenericError();
    } catch (lsError) {
      console.error(lsError);
      throw getGenericError();
    }
  }
}

export async function deleteBooking(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete booking");
    return await response.json();
  } catch (error) {
    console.warn(`JSON Server unavailable. Deleting booking ID ${id} from localStorage.`, error);
    try {
      const existingRaw = localStorage.getItem('interiorspace_bookings');
      let bookings = existingRaw ? JSON.parse(existingRaw) : [];
      bookings = bookings.filter(b => String(b.id) !== String(id));
      localStorage.setItem('interiorspace_bookings', JSON.stringify(bookings));
      return { success: true };
    } catch (lsError) {
      console.error(lsError);
      throw getGenericError();
    }
  }
}

// ----------------------------------------------------
// USERS / AUTH (localStorage: interiorspace_users)
// ----------------------------------------------------

export async function checkEmailExists(email) {
  try {
    const response = await fetch(`${API_BASE_URL}/users?email=${encodeURIComponent(email.trim())}`);
    if (!response.ok) throw new Error("Failed to check email");
    return await response.json();
  } catch (error) {
    console.warn("JSON Server unavailable. Checking email existence in localStorage.", error);
    try {
      const usersRaw = localStorage.getItem('interiorspace_users');
      const users = usersRaw ? JSON.parse(usersRaw) : [];
      return users.filter(u => u.email.toLowerCase() === email.trim().toLowerCase());
    } catch (lsError) {
      console.error(lsError);
      return [];
    }
  }
}

export async function getUsers() {
  try {
    const response = await fetch(`${API_BASE_URL}/users`);
    if (!response.ok) throw new Error("Failed to load users");
    return await response.json();
  } catch (error) {
    console.warn("JSON Server unavailable. Reading users from localStorage.", error);
    try {
      const usersRaw = localStorage.getItem('interiorspace_users');
      return usersRaw ? JSON.parse(usersRaw) : [];
    } catch (lsError) {
      console.error(lsError);
      return [];
    }
  }
}

export async function getUser(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/users/${id}`);
    if (!response.ok) throw new Error("Failed to load user details");
    return await response.json();
  } catch (error) {
    console.warn(`JSON Server unavailable. Fetching user ID ${id} from localStorage.`, error);
    try {
      const current = localStorage.getItem('interiorspace_current_user');
      const currentUser = current ? JSON.parse(current) : null;
      if (currentUser && String(currentUser.id) === String(id)) {
        return currentUser;
      }
      const usersRaw = localStorage.getItem('interiorspace_users');
      const users = usersRaw ? JSON.parse(usersRaw) : [];
      const user = users.find(u => String(u.id) === String(id));
      if (!user) throw getGenericError();
      return user;
    } catch (lsError) {
      console.error(lsError);
      throw getGenericError();
    }
  }
}

export async function registerUser(data) {
  try {
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Failed to register user");
    return await response.json();
  } catch (error) {
    console.warn("JSON Server unavailable. Registering user in localStorage.", error);
    const newUser = {
      id: data.id || "u-" + Math.floor(1000 + Math.random() * 9000),
      name: data.fullName || data.name,
      fullName: data.fullName || data.name,
      email: data.email,
      phone: data.phone || "",
      password: data.password,
      role: 'user',
      createdAt: new Date().toISOString()
    };
    try {
      const usersRaw = localStorage.getItem('interiorspace_users');
      const users = usersRaw ? JSON.parse(usersRaw) : [];
      if (users.some(u => u.email.toLowerCase() === newUser.email.toLowerCase())) {
        throw new Error("An account with this email already exists.");
      }
      users.push(newUser);
      localStorage.setItem('interiorspace_users', JSON.stringify(users));
      localStorage.setItem('interiorspace_current_user', JSON.stringify(newUser));
    } catch (lsError) {
      console.error(lsError);
      throw lsError.message ? lsError : getGenericError();
    }
    return newUser;
  }
}

export async function loginUser(email, password) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
    );
    if (!response.ok) throw new Error("Login request failed");
    return await response.json();
  } catch (error) {
    console.warn("JSON Server unavailable. Performing login from localStorage.", error);
    try {
      const usersRaw = localStorage.getItem('interiorspace_users');
      const users = usersRaw ? JSON.parse(usersRaw) : [];
      const user = users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );
      if (!user) {
        throw new Error("Invalid email or password");
      }
      localStorage.setItem('interiorspace_current_user', JSON.stringify(user));
      return [user];
    } catch (lsError) {
      console.error(lsError);
      throw lsError.message ? lsError : getGenericError();
    }
  }
}

export async function updateUser(id, updates) {
  try {
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updates),
    });
    if (!response.ok) throw new Error("Failed to update user profile");
    return await response.json();
  } catch (error) {
    console.warn(`JSON Server unavailable. Updating user ID ${id} in localStorage.`, error);
    try {
      const usersRaw = localStorage.getItem('interiorspace_users');
      const users = usersRaw ? JSON.parse(usersRaw) : [];
      const idx = users.findIndex(u => String(u.id) === String(id));
      let updatedUser = null;
      if (idx !== -1) {
        users[idx] = { ...users[idx], ...updates };
        localStorage.setItem('interiorspace_users', JSON.stringify(users));
        updatedUser = users[idx];
      }
      const current = localStorage.getItem('interiorspace_current_user');
      let currentUser = current ? JSON.parse(current) : null;
      if (currentUser && String(currentUser.id) === String(id)) {
        currentUser = { ...currentUser, ...updates };
        localStorage.setItem('interiorspace_current_user', JSON.stringify(currentUser));
        if (!updatedUser) updatedUser = currentUser;
      }
      if (!updatedUser) throw getGenericError();
      return updatedUser;
    } catch (lsError) {
      console.error(lsError);
      throw getGenericError();
    }
  }
}

// ----------------------------------------------------
// WISHLIST (localStorage fallback helper)
// ----------------------------------------------------

export async function getWishlist(userId) {
  try {
    const response = await fetch(`${API_BASE_URL}/wishlist?userId=${userId}`);
    if (!response.ok) throw new Error("Failed to load saved designs");
    return await response.json();
  } catch (error) {
    console.warn(`JSON Server unavailable. Fetching wishlist for user ${userId} from localStorage.`, error);
    try {
      const wishlistRaw = localStorage.getItem('interiorspace_wishlist');
      const wishlist = wishlistRaw ? JSON.parse(wishlistRaw) : [];
      return wishlist.filter(item => String(item.userId) === String(userId));
    } catch (lsError) {
      console.error(lsError);
      return [];
    }
  }
}

export async function addWishlistItem(data) {
  try {
    const response = await fetch(`${API_BASE_URL}/wishlist`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Failed to save design to wishlist");
    return await response.json();
  } catch (error) {
    console.warn("JSON Server unavailable. Adding wishlist item to localStorage.", error);
    const newItem = {
      id: data.id || "w-" + Math.floor(10000 + Math.random() * 90000),
      userId: data.userId,
      designId: data.designId,
      designTitle: data.designTitle,
      designImage: data.designImage,
      category: data.category || 'General',
      createdAt: data.createdAt || new Date().toISOString()
    };
    try {
      const wishlistRaw = localStorage.getItem('interiorspace_wishlist');
      const wishlist = wishlistRaw ? JSON.parse(wishlistRaw) : [];
      if (!wishlist.some(item => String(item.designId) === String(newItem.designId) && String(item.userId) === String(newItem.userId))) {
        wishlist.push(newItem);
        localStorage.setItem('interiorspace_wishlist', JSON.stringify(wishlist));
      }
    } catch (lsError) {
      console.error(lsError);
    }
    return newItem;
  }
}

export async function deleteWishlistItem(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/wishlist/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to remove design from wishlist");
    return await response.json();
  } catch (error) {
    console.warn(`JSON Server unavailable. Removing wishlist item ${id} from localStorage.`, error);
    try {
      const wishlistRaw = localStorage.getItem('interiorspace_wishlist');
      let wishlist = wishlistRaw ? JSON.parse(wishlistRaw) : [];
      wishlist = wishlist.filter(item => String(item.id) !== String(id) && String(item.designId) !== String(id));
      localStorage.setItem('interiorspace_wishlist', JSON.stringify(wishlist));
    } catch (lsError) {
      console.error(lsError);
    }
    return { success: true };
  }
}

// ----------------------------------------------------
// REVIEWS (localStorage: interiorspace_reviews)
// ----------------------------------------------------

export async function getReviews() {
  try {
    const response = await fetch(`${API_BASE_URL}/reviews`);
    if (!response.ok) throw new Error("Failed to load reviews");
    return await response.json();
  } catch (error) {
    console.warn("JSON Server unavailable. Reading reviews from localStorage.", error);
    try {
      const reviewsRaw = localStorage.getItem('interiorspace_reviews');
      return reviewsRaw ? JSON.parse(reviewsRaw) : [];
    } catch (lsError) {
      console.error(lsError);
      return [];
    }
  }
}

export async function getReviewsByCompany(companyId) {
  try {
    const response = await fetch(`${API_BASE_URL}/reviews?companyId=${companyId}`);
    if (!response.ok) throw new Error("Failed to load company reviews");
    return await response.json();
  } catch (error) {
    console.warn(`JSON Server unavailable. Fetching reviews for company ${companyId} from localStorage.`, error);
    try {
      const reviewsRaw = localStorage.getItem('interiorspace_reviews');
      const reviews = reviewsRaw ? JSON.parse(reviewsRaw) : [];
      return reviews.filter(r => String(r.companyId) === String(companyId));
    } catch (lsError) {
      console.error(lsError);
      return [];
    }
  }
}

export async function addReview(data) {
  try {
    const response = await fetch(`${API_BASE_URL}/reviews`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Failed to post review");
    return await response.json();
  } catch (error) {
    console.warn("JSON Server unavailable. Adding review to localStorage.", error);
    const newReview = {
      id: data.id || "r-" + Math.floor(10000 + Math.random() * 90000),
      companyId: data.companyId,
      userId: data.userId,
      userName: data.userName,
      rating: Number(data.rating),
      comment: data.comment,
      createdAt: data.createdAt || new Date().toISOString()
    };
    try {
      const reviewsRaw = localStorage.getItem('interiorspace_reviews');
      const reviews = reviewsRaw ? JSON.parse(reviewsRaw) : [];
      reviews.push(newReview);
      localStorage.setItem('interiorspace_reviews', JSON.stringify(reviews));
    } catch (lsError) {
      console.error(lsError);
    }
    return newReview;
  }
}

export async function updateReview(id, updates) {
  try {
    const response = await fetch(`${API_BASE_URL}/reviews/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updates),
    });
    if (!response.ok) throw new Error("Failed to update review");
    return await response.json();
  } catch (error) {
    console.warn(`JSON Server unavailable. Updating review ${id} in localStorage.`, error);
    try {
      const reviewsRaw = localStorage.getItem('interiorspace_reviews');
      const reviews = reviewsRaw ? JSON.parse(reviewsRaw) : [];
      const idx = reviews.findIndex(r => String(r.id) === String(id));
      if (idx !== -1) {
        reviews[idx] = { ...reviews[idx], ...updates };
        localStorage.setItem('interiorspace_reviews', JSON.stringify(reviews));
        return reviews[idx];
      }
      throw getGenericError();
    } catch (lsError) {
      console.error(lsError);
      throw getGenericError();
    }
  }
}

export async function deleteReview(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/reviews/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete review");
    return await response.json();
  } catch (error) {
    console.warn(`JSON Server unavailable. Deleting review ${id} in localStorage.`, error);
    try {
      const reviewsRaw = localStorage.getItem('interiorspace_reviews');
      let reviews = reviewsRaw ? JSON.parse(reviewsRaw) : [];
      reviews = reviews.filter(r => String(r.id) !== String(id));
      localStorage.setItem('interiorspace_reviews', JSON.stringify(reviews));
      return { success: true };
    } catch (lsError) {
      console.error(lsError);
      throw getGenericError();
    }
  }
}
