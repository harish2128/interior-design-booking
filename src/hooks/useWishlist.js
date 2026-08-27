import { useState, useEffect, useCallback } from 'react';
import { getStoredWishlist, toggleStoredWishlist } from '../utils/wishlist';
import { getWishlist, addWishlistItem, deleteWishlistItem } from '../services/api';
import { designsData } from '../data/designs';

export function useWishlist() {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const raw = localStorage.getItem('interiorspace_current_user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [localWishlist, setLocalWishlist] = useState(() => getStoredWishlist());
  const [serverWishlist, setServerWishlist] = useState([]);
  const [loading, setLoading] = useState(false);

  // Sync auth state
  useEffect(() => {
    const handleAuthChange = () => {
      try {
        const raw = localStorage.getItem('interiorspace_current_user');
        setCurrentUser(raw ? JSON.parse(raw) : null);
      } catch {
        setCurrentUser(null);
      }
    };
    window.addEventListener('auth_change', handleAuthChange);
    return () => window.removeEventListener('auth_change', handleAuthChange);
  }, []);

  // Sync local wishlist state (when logged out)
  useEffect(() => {
    const handleLocalWishlistChange = (e) => {
      if (e.detail) {
        setLocalWishlist(e.detail);
      } else {
        setLocalWishlist(getStoredWishlist());
      }
    };
    window.addEventListener('wishlist_change', handleLocalWishlistChange);
    window.addEventListener('storage', handleLocalWishlistChange);
    return () => {
      window.removeEventListener('wishlist_change', handleLocalWishlistChange);
      window.removeEventListener('storage', handleLocalWishlistChange);
    };
  }, []);

  // Fetch server wishlist when user changes
  useEffect(() => {
    if (currentUser) {
      setLoading(true);
      getWishlist(currentUser.id)
        .then((data) => {
          setServerWishlist(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error('Error fetching wishlist from server:', err);
          setLoading(false);
        });
    } else {
      setServerWishlist([]);
    }
  }, [currentUser]);

  const toggleWishlist = useCallback((designId) => {
    const idNum = Number(designId);
    if (currentUser) {
      const existingItem = serverWishlist.find((item) => Number(item.designId) === idNum);
      if (existingItem) {
        // DELETE
        deleteWishlistItem(existingItem.id)
          .then(() => {
            setServerWishlist((prev) => prev.filter((item) => item.id !== existingItem.id));
          })
          .catch((err) => {
            console.error('Error removing from server wishlist:', err);
            alert('Something went wrong. Please try again.');
          });
      } else {
        // POST
        const design = designsData.find((d) => Number(d.id) === idNum);
        const data = {
          userId: currentUser.id,
          designId: idNum,
          designTitle: design?.title || 'Design Concept',
          designImage: design?.image || '',
          category: design?.category || 'General',
          createdAt: new Date().toISOString(),
        };
        addWishlistItem(data)
          .then((savedItem) => {
            setServerWishlist((prev) => [...prev, savedItem]);
          })
          .catch((err) => {
            console.error('Error adding to server wishlist:', err);
            alert('Something went wrong. Please try again.');
          });
      }
    } else {
      // LocalStorage toggle
      toggleStoredWishlist(designId);
    }
  }, [currentUser, serverWishlist]);

  const isInWishlist = useCallback((designId) => {
    const idNum = Number(designId);
    if (currentUser) {
      return serverWishlist.some((item) => Number(item.designId) === idNum);
    } else {
      return localWishlist.includes(idNum);
    }
  }, [currentUser, serverWishlist, localWishlist]);

  return {
    wishlist: currentUser ? serverWishlist.map(x => Number(x.designId)) : localWishlist,
    toggleWishlist,
    isInWishlist,
    loading
  };
}
