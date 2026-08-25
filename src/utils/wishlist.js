const STORAGE_KEY = 'interiorspace_wishlist';

/**
 * Retrieves the stored wishlist array of design IDs from localStorage.
 * @returns {number[]} Array of design IDs
 */
export const getStoredWishlist = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Error reading wishlist from localStorage:', error);
    return [];
  }
};

/**
 * Saves the wishlist array to localStorage and triggers a custom event.
 * @param {number[]} wishlist 
 */
export const saveStoredWishlist = (wishlist) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist));
    // Dispatch custom event for cross-component sync
    window.dispatchEvent(new CustomEvent('wishlist_change', { detail: wishlist }));
  } catch (error) {
    console.error('Error saving wishlist to localStorage:', error);
  }
};

/**
 * Toggles a design ID in the wishlist.
 * @param {number} designId 
 * @returns {boolean} True if now in wishlist, false if removed
 */
export const toggleStoredWishlist = (designId) => {
  const current = getStoredWishlist();
  const idNum = Number(designId);
  const exists = current.includes(idNum);
  let updated;
  
  if (exists) {
    updated = current.filter(id => id !== idNum);
  } else {
    updated = [...current, idNum];
  }
  
  saveStoredWishlist(updated);
  return !exists;
};

/**
 * Checks if an ID is present in the wishlist.
 * @param {number} designId 
 * @returns {boolean}
 */
export const isItemInWishlist = (designId) => {
  const current = getStoredWishlist();
  return current.includes(Number(designId));
};
