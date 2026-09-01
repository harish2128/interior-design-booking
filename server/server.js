import express from 'express';
import cors from 'cors';
import {
  readData,
  writeData,
  findById,
  addItem,
  updateById,
  deleteById,
} from './fileStorage.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Enable CORS for React dev server
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// Root health check
app.get('/', (req, res) => {
  res.json({
    message: 'InteriorSpace Local File Storage Server Running',
    version: '1.0.0',
    storage: 'src/local-storage/*.json',
  });
});

// ====================================================
// 1. USERS ENDPOINTS
// ====================================================

// GET /users (supports ?email=... and ?password=...)
app.get('/users', async (req, res) => {
  try {
    const users = await readData('users.json');
    const { email, password } = req.query;

    let result = users;
    if (email) {
      result = result.filter(
        (u) => u.email && u.email.toLowerCase() === String(email).trim().toLowerCase()
      );
    }
    if (password) {
      result = result.filter((u) => u.password === String(password));
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve users', details: error.message });
  }
});

// GET /users/:id
app.get('/users/:id', async (req, res) => {
  try {
    const user = await findById('users.json', req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve user', details: error.message });
  }
});

// POST /users
app.post('/users', async (req, res) => {
  try {
    const users = await readData('users.json');
    const { fullName, name, email, phone, password, role } = req.body;

    const userEmail = (email || '').trim().toLowerCase();
    if (!userEmail) {
      return res.status(400).json({ error: 'Email is required' });
    }

    const existing = users.find((u) => u.email && u.email.toLowerCase() === userEmail);
    if (existing) {
      return res.status(400).json({ error: 'An account with this email already exists.' });
    }

    const newUser = {
      id: req.body.id || `user_${Date.now()}`,
      name: name || fullName || 'User',
      fullName: fullName || name || 'User',
      email: (email || '').trim(),
      phone: phone || '',
      password: password || '',
      role: role || 'user',
      createdAt: req.body.createdAt || new Date().toISOString(),
    };

    // Exclude confirmPassword if present
    delete newUser.confirmPassword;

    await addItem('users.json', newUser);
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create user', details: error.message });
  }
});

// PATCH /users/:id
app.patch('/users/:id', async (req, res) => {
  try {
    const updates = { ...req.body };
    delete updates.confirmPassword;

    const updatedUser = await updateById('users.json', req.params.id, updates);
    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update user', details: error.message });
  }
});

// DELETE /users/:id
app.delete('/users/:id', async (req, res) => {
  try {
    const deleted = await deleteById('users.json', req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete user', details: error.message });
  }
});

// ====================================================
// 2. COMPANIES ENDPOINTS
// ====================================================

// GET /companies
app.get('/companies', async (req, res) => {
  try {
    const companies = await readData('companies.json');
    res.json(companies);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve companies', details: error.message });
  }
});

// GET /companies/:id
app.get('/companies/:id', async (req, res) => {
  try {
    const company = await findById('companies.json', req.params.id);
    if (!company) {
      return res.status(404).json({ error: 'Company not found' });
    }
    res.json(company);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve company', details: error.message });
  }
});

// ====================================================
// 3. DESIGNS ENDPOINTS
// ====================================================

// GET /designs (supports ?category=...)
app.get('/designs', async (req, res) => {
  try {
    const designs = await readData('designs.json');
    const { category, companyId } = req.query;

    let result = designs;
    if (category) {
      result = result.filter(
        (d) => d.category && d.category.toLowerCase() === String(category).toLowerCase()
      );
    }
    if (companyId) {
      result = result.filter((d) => String(d.companyId) === String(companyId));
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve designs', details: error.message });
  }
});

// GET /designs/:id
app.get('/designs/:id', async (req, res) => {
  try {
    const design = await findById('designs.json', req.params.id);
    if (!design) {
      return res.status(404).json({ error: 'Design not found' });
    }
    res.json(design);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve design', details: error.message });
  }
});

// ====================================================
// 4. MATERIALS ENDPOINTS
// ====================================================

// GET /materials (supports ?category=...)
app.get('/materials', async (req, res) => {
  try {
    const materials = await readData('materials.json');
    const { category } = req.query;

    let result = materials;
    if (category) {
      result = result.filter(
        (m) => m.category && m.category.toLowerCase() === String(category).toLowerCase()
      );
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve materials', details: error.message });
  }
});

// GET /materials/:id
app.get('/materials/:id', async (req, res) => {
  try {
    const material = await findById('materials.json', req.params.id);
    if (!material) {
      return res.status(404).json({ error: 'Material not found' });
    }
    res.json(material);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve material', details: error.message });
  }
});

// ====================================================
// 5. BOOKINGS ENDPOINTS
// ====================================================

// GET /bookings (supports ?userId=... and ?email=...)
app.get('/bookings', async (req, res) => {
  try {
    const bookings = await readData('bookings.json');
    const { userId, email } = req.query;

    let result = bookings;
    if (userId) {
      result = result.filter((b) => String(b.userId) === String(userId));
    }
    if (email) {
      result = result.filter(
        (b) => b.email && b.email.toLowerCase() === String(email).trim().toLowerCase()
      );
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve bookings', details: error.message });
  }
});

// GET /bookings/:id
app.get('/bookings/:id', async (req, res) => {
  try {
    const booking = await findById('bookings.json', req.params.id);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    res.json(booking);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve booking', details: error.message });
  }
});

// POST /bookings
app.post('/bookings', async (req, res) => {
  try {
    const id = req.body.id || `booking_${Date.now()}`;
    const bookingId = req.body.bookingId || id;

    const newBooking = {
      id,
      bookingId,
      userId: req.body.userId || '',
      companyId: req.body.companyId || '',
      companyName: req.body.companyName || 'Interior Design Studio',
      name: req.body.name || req.body.customerName || req.body.fullName || '',
      customerName: req.body.customerName || req.body.fullName || req.body.name || '',
      fullName: req.body.fullName || req.body.customerName || req.body.name || '',
      email: req.body.email || '',
      phone: req.body.phone || '',
      service: req.body.service || req.body.designCategory || req.body.projectType || 'Interior Consultation',
      design: req.body.design || req.body.designCategory || null,
      designCategory: req.body.designCategory || req.body.design || null,
      materials: req.body.materials || [],
      propertyType: req.body.propertyType || '',
      projectType: req.body.projectType || '',
      budget: req.body.budget || '',
      city: req.body.city || '',
      description: req.body.description || '',
      date: req.body.date || req.body.preferredDate || '',
      preferredDate: req.body.preferredDate || req.body.date || '',
      time: req.body.time || req.body.preferredTime || '',
      preferredTime: req.body.preferredTime || req.body.time || '',
      status: req.body.status || 'Confirmed',
      createdAt: req.body.createdAt || new Date().toISOString(),
    };

    await addItem('bookings.json', newBooking);
    res.status(201).json(newBooking);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create booking', details: error.message });
  }
});

// PATCH /bookings/:id
app.patch('/bookings/:id', async (req, res) => {
  try {
    const updatedBooking = await updateById('bookings.json', req.params.id, req.body);
    if (!updatedBooking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    res.json(updatedBooking);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update booking', details: error.message });
  }
});

// DELETE /bookings/:id
app.delete('/bookings/:id', async (req, res) => {
  try {
    const deleted = await deleteById('bookings.json', req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    res.json({ success: true, message: 'Booking deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete booking', details: error.message });
  }
});

// ====================================================
// 6. REVIEWS ENDPOINTS
// ====================================================

// GET /reviews (supports ?companyId=...)
app.get('/reviews', async (req, res) => {
  try {
    const reviews = await readData('reviews.json');
    const { companyId } = req.query;

    let result = reviews;
    if (companyId) {
      result = result.filter((r) => String(r.companyId) === String(companyId));
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve reviews', details: error.message });
  }
});

// POST /reviews
app.post('/reviews', async (req, res) => {
  try {
    const { companyId, companyName, userId, userName, rating, comment } = req.body;

    const numRating = Number(rating);
    if (isNaN(numRating) || numRating < 1 || numRating > 5) {
      return res.status(400).json({ error: 'Rating must be a number between 1 and 5' });
    }

    const newReview = {
      id: req.body.id || `rev_${Date.now()}`,
      companyId: companyId || '',
      companyName: companyName || '',
      userId: userId || '',
      userName: userName || 'Anonymous User',
      rating: numRating,
      comment: (comment || '').trim(),
      createdAt: req.body.createdAt || new Date().toISOString(),
    };

    await addItem('reviews.json', newReview);
    res.status(201).json(newReview);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create review', details: error.message });
  }
});

// PATCH /reviews/:id
app.patch('/reviews/:id', async (req, res) => {
  try {
    const updates = { ...req.body };
    if (updates.rating !== undefined) {
      const numRating = Number(updates.rating);
      if (isNaN(numRating) || numRating < 1 || numRating > 5) {
        return res.status(400).json({ error: 'Rating must be a number between 1 and 5' });
      }
      updates.rating = numRating;
    }

    const updatedReview = await updateById('reviews.json', req.params.id, updates);
    if (!updatedReview) {
      return res.status(404).json({ error: 'Review not found' });
    }
    res.json(updatedReview);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update review', details: error.message });
  }
});

// DELETE /reviews/:id
app.delete('/reviews/:id', async (req, res) => {
  try {
    const deleted = await deleteById('reviews.json', req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Review not found' });
    }
    res.json({ success: true, message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete review', details: error.message });
  }
});

// ====================================================
// 7. WISHLIST ENDPOINTS
// ====================================================

// GET /wishlist (supports ?userId=...)
app.get('/wishlist', async (req, res) => {
  try {
    const wishlist = await readData('wishlist.json');
    const { userId } = req.query;

    let result = wishlist;
    if (userId) {
      result = result.filter((item) => String(item.userId) === String(userId));
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve wishlist', details: error.message });
  }
});

// POST /wishlist
app.post('/wishlist', async (req, res) => {
  try {
    const wishlist = await readData('wishlist.json');
    const { userId, designId, designName, designTitle, image, designImage, category } = req.body;

    // Prevent duplicate wishlist items for same user and design
    const existing = wishlist.find(
      (item) => String(item.userId) === String(userId) && String(item.designId) === String(designId)
    );

    if (existing) {
      return res.status(200).json(existing);
    }

    const newItem = {
      id: req.body.id || `wish_${Date.now()}`,
      userId: userId || '',
      designId: designId,
      designName: designName || designTitle || 'Design Concept',
      designTitle: designTitle || designName || 'Design Concept',
      image: image || designImage || '',
      designImage: designImage || image || '',
      category: category || 'General',
      createdAt: req.body.createdAt || new Date().toISOString(),
    };

    await addItem('wishlist.json', newItem);
    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add item to wishlist', details: error.message });
  }
});

// DELETE /wishlist/:id
app.delete('/wishlist/:id', async (req, res) => {
  try {
    const list = await readData('wishlist.json');
    const targetId = req.params.id;

    // Match by item.id or item.designId
    const filtered = list.filter(
      (item) => String(item.id) !== String(targetId) && String(item.designId) !== String(targetId)
    );

    if (filtered.length === list.length) {
      return res.status(404).json({ error: 'Wishlist item not found' });
    }

    await writeData('wishlist.json', filtered);
    res.json({ success: true, message: 'Wishlist item deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete wishlist item', details: error.message });
  }
});

// Start listening
app.listen(PORT, () => {
  console.log(`==================================================`);
  console.log(`Local file storage server running on:`);
  console.log(`http://localhost:${PORT}`);
  console.log(`Storage location: src/local-storage/*.json`);
  console.log(`==================================================`);
});
