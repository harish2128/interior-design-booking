import { useState, useEffect, useCallback } from 'react';
import { getStoredWishlist, toggleStoredWishlist } from '../utils/wishlist';

export function useWishlist() {
  const [wishlist, setWishlist] = useState(() => getStoredWishlist());

  useEffect(() => {
    const handleWishlistChange = (e) => {
      if (e.detail) {
        setWishlist(e.detail);
      } else {
        setWishlist(getStoredWishlist());
      }
    };

    window.addEventListener('wishlist_change', handleWishlistChange);
    window.addEventListener('storage', handleWishlistChange);

    return () => {
      window.removeEventListener('wishlist_change', handleWishlistChange);
      window.removeEventListener('storage', handleWishlistChange);
    };
  }, []);

  const toggleWishlist = useCallback((id) => {
    toggleStoredWishlist(id);
  }, []);

  const isInWishlist = useCallback((id) => {
    return wishlist.includes(Number(id));
  }, [wishlist]);

  return {
    wishlist,
    toggleWishlist,
    isInWishlist
  };
}
