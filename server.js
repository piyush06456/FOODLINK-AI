require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { createClient } = require('@supabase/supabase-js');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize Supabase
const supabaseUrl = process.env.SUPABASE_URL || 'https://slrduutjulxethxfsbtt.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

const upload = multer({ storage: multer.memoryStorage() });

// Authentication Middleware
const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) return res.status(401).json({ message: 'No token provided' });

  try {
    const { data: { user }, error } = await supabase.auth.getUser(token);
    if (error || !user) throw error;
    
    // Fetch profile data
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();
      
    req.user = { ...user, ...profile };
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};

// ==================== STORAGE ROUTES ====================
app.post('/api/upload', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const file = req.file;
    const fileExt = file.originalname.split('.').pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const filePath = `food-items/${fileName}`;

    const { data, error } = await supabase.storage
      .from('food-images')
      .upload(filePath, file.buffer, {
        contentType: file.mimetype,
        upsert: false
      });

    if (error) throw error;

    const { data: { publicUrl } } = supabase.storage
      .from('food-images')
      .getPublicUrl(filePath);

    res.json({ imageUrl: publicUrl });
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ message: 'Error uploading image' });
  }
});

// ==================== AUTH ROUTES ====================
app.post('/api/signup', async (req, res) => {
  try {
    const userData = req.body;
    
    // 1. Sign up user in Supabase Auth with metadata for the trigger
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: userData.email,
      password: userData.password,
      options: {
        data: {
          firstName: userData.firstName,
          lastName: userData.lastName,
          userType: userData.userType
        }
      }
    });

    if (authError) return res.status(400).json({ message: authError.message });

    // 2. Upsert profile in public.profiles (handles both trigger and manual flow)
    const { error: profileError } = await supabase
      .from('profiles')
      .upsert([{
        id: authData.user.id,
        first_name: userData.firstName,
        last_name: userData.lastName,
        email: userData.email,
        phone: userData.phone,
        user_type: userData.userType,
        restaurant_name: userData.restaurantName,
        institution_name: userData.institutionName,
        code: userData.code || '',
        manager: userData.manager || '',
        city: userData.city || '',
        student_id: userData.studentId || '',
        lat: userData.lat || (13.0 + Math.random() * 0.1),
        lng: userData.lng || (80.2 + Math.random() * 0.1)
      }], { onConflict: 'id' });

    if (profileError) {
      return res.status(400).json({ message: profileError.message });
    }

    res.status(201).json({ 
      message: 'Account created successfully!',
      token: authData.session?.access_token,
      user: { ...authData.user, userType: userData.userType }
    });
    
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: 'Server error during signup' });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) return res.status(401).json({ message: 'Invalid credentials' });

    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', data.user.id)
      .single();

    res.json({
      message: 'Login successful!',
      token: data.session.access_token,
      user: { ...data.user, ...profile }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
});

app.get('/api/me', authMiddleware, (req, res) => {
  res.json(req.user);
});

// ==================== FOOD ROUTES ====================
app.get('/api/foods', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('foods')
      .select('*')
      .order('posted', { ascending: false });
    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching foods' });
  }
});

app.post('/api/foods', authMiddleware, async (req, res) => {
  const { name, qty, type, exp, addr, emoji, lat, lng, image_url, source } = req.body;
  try {
    const newFood = {
      name: name || 'Food Item',
      qty: qty || '1 kg',
      type: type || 'Veg',
      exp: exp || '3 hrs',
      addr: addr || 'Unknown',
      emoji: emoji || '🍽️',
      user_id: req.user.id,
      status: 'available',
      posted: new Date().toISOString(),
      lat: lat || 13.065,
      lng: lng || 80.255,
      image_url,
      source: source || (req.user.user_type === 'restaurant' ? 'restaurant' : req.user.user_type === 'school' ? 'school' : 'other')
    };

    const { data, error } = await supabase.from('foods').insert([newFood]).select().single();
    if (error) throw error;

    await supabase.from('alerts').insert([{
      dot: 'g',
      text: `🍽️ <strong>New Food Posted:</strong> ${data.name} (${data.qty})`,
      time: 'Just now'
    }]);

    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ message: 'Error posting food' });
  }
});

app.post('/api/foods/:id/claim', authMiddleware, async (req, res) => {
  try {
    const { ngoName } = req.body;
    const { data, error } = await supabase
      .from('foods')
      .update({ status: 'claimed', ngo_name: ngoName || 'NGO' })
      .eq('id', req.params.id)
      .select().single();

    if (error) throw error;

    await supabase.from('alerts').insert([{
      dot: 'g',
      text: `✅ <strong>${data.name}</strong> claimed by ${ngoName || 'an NGO'}!`,
      time: 'Just now'
    }]);

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: 'Error claiming food' });
  }
});

app.delete('/api/foods/:id', authMiddleware, async (req, res) => {
  try {
    const { error } = await supabase
      .from('foods')
      .delete()
      .eq('id', req.params.id)
      .eq('user_id', req.user.id);
    if (error) throw error;
    res.json({ message: 'Food deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting food' });
  }
});

// ==================== NGO & VOLUNTEER ROUTES ====================
app.get('/api/ngos', async (req, res) => {
  try {
    const { data, error } = await supabase.from('ngos').select('*');
    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching NGOs' });
  }
});

app.get('/api/volunteers', async (req, res) => {
  try {
    const { data, error } = await supabase.from('profiles').select('*').eq('user_type', 'volunteer');
    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching volunteers' });
  }
});

// ==================== SCHOOL CANTEEN & NSS ROUTES ====================
app.get('/api/canteen/receivers', async (req, res) => {
  try {
    const { data, error } = await supabase.from('receivers').select('*');
    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching receivers' });
  }
});

app.post('/api/canteen/post', authMiddleware, async (req, res) => {
  const { foodName, quantity, autoPostTime } = req.body;
  try {
    const newFood = {
      name: foodName,
      qty: quantity + ' portions',
      type: 'Veg',
      addr: req.user.institution_name ? `${req.user.institution_name}, ${req.user.city || 'Chennai'}` : 'School Canteen, Chennai',
      emoji: '🏫',
      user_id: req.user.id,
      status: 'available',
      posted: new Date().toISOString(),
      lat: req.user.lat || 13.065,
      lng: req.user.lng || 80.255,
      source: 'school',
      auto_post_time: autoPostTime || null
    };

    const { data, error } = await supabase.from('foods').insert([newFood]).select().single();
    if (error) throw error;

    await supabase.from('alerts').insert([{
      dot: 'r',
      text: `🏫 <strong>School Leftover Alert:</strong> ${newFood.name} available!`,
      time: 'Just now'
    }]);

    res.status(201).json({ message: 'Canteen food posted!', food: data });
  } catch (err) {
    res.status(500).json({ message: 'Error posting canteen food' });
  }
});

app.get('/api/nss/credits', async (req, res) => {
  try {
    const { data, error } = await supabase.from('nss_credits').select('*');
    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching NSS credits' });
  }
});

app.post('/api/nss/log', authMiddleware, async (req, res) => {
  const { hours, activity } = req.body;
  if (req.user.user_type !== 'student') return res.status(403).json({ message: 'Only students can log NSS hours.' });

  try {
    const studentFullName = `${req.user.first_name} ${req.user.last_name}`;
    const { data: existing } = await supabase.from('nss_credits').select('*').eq('name', studentFullName).single();

    if (existing) {
      await supabase.from('nss_credits').update({ hours: existing.hours + hours }).eq('id', existing.id);
    } else {
      await supabase.from('nss_credits').insert([{
        name: studentFullName,
        hours,
        institution: req.user.institution_name,
        activity: activity || 'Volunteer',
        student_id: req.user.id
      }]);
    }
    res.status(201).json({ message: 'NSS hours updated!' });
  } catch (err) {
    res.status(500).json({ message: 'Error logging NSS hours' });
  }
});

// ==================== STATS & DASHBOARD ====================
app.get('/api/alerts', async (req, res) => {
  try {
    const { data, error } = await supabase.from('alerts').select('*').order('created_at', { ascending: false }).limit(20);
    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching alerts' });
  }
});

app.post('/api/alerts', async (req, res) => {
  try {
    const { dot, text, time } = req.body;
    const { data, error } = await supabase.from('alerts').insert([{ dot: dot || 'g', text, time: time || 'Just now' }]).select().single();
    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ message: 'Error adding alert' });
  }
});

app.get('/api/stats', async (req, res) => {
  try {
    const { data: foods } = await supabase.from('foods').select('*');
    const { data: profiles } = await supabase.from('profiles').select('*');
    const { data: ngos } = await supabase.from('ngos').select('*');
    const { data: volunteers } = await supabase.from('profiles').select('*').eq('user_type', 'volunteer');

    const claimed = foods.filter(f => f.status === 'claimed');
    const totalKg = claimed.reduce((acc, f) => acc + (parseFloat(f.qty) || 0), 0);

    res.json({
      mealsRescued: Math.round(totalKg * 5) || 175,
      activeFoods: foods.filter(f => f.status !== 'claimed').length,
      urgentPickups: foods.filter(f => f.status === 'urgent').length,
      co2Saved: Math.round(totalKg * 2.5) || 89,
      totalUsers: profiles.length,
      restaurantsCount: profiles.filter(p => p.user_type === 'restaurant').length,
      volunteersCount: volunteers.length,
      ngosCount: ngos.length
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching stats' });
  }
});

app.get('/api/activity', async (req, res) => {
  try {
    const { data: foods } = await supabase.from('foods').select('*').order('posted', { ascending: false }).limit(6);
    const activity = (foods || []).map(f => {
      const diffMin = Math.round((new Date() - new Date(f.posted)) / 60000);
      const timeLabel = diffMin < 60 ? `${diffMin}m ago` : diffMin < 1440 ? `${Math.round(diffMin/60)}h ago` : `${Math.round(diffMin/1440)}d ago`;
      return {
        emoji: f.emoji,
        name: `${f.name} — ${f.addr.split(',')[0]}`,
        meta: [f.qty, f.ngo_name || 'Pending...', timeLabel],
        status: f.status,
        statusLabel: f.status === 'claimed' ? 'Delivered' : f.status === 'urgent' ? 'Urgent' : 'Available'
      };
    });
    res.json(activity);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching activity' });
  }
});

app.get('/api/leaderboard', async (req, res) => {
  try {
    const { data: profiles } = await supabase.from('profiles').select('*').eq('user_type', 'restaurant').order('impact_score', { ascending: false }).limit(5);
    const { data: ngos } = await supabase.from('ngos').select('*').order('meals_served', { ascending: false }).limit(5);
    
    res.json({
      restaurants: (profiles || []).map(u => ({
        emoji: '🌿', name: u.restaurant_name || u.first_name, score: u.impact_score || 0, sub: `${u.meals_rescued || 0} meals`, pct: Math.min((u.impact_score || 0) / 10, 100)
      })),
      ngos: (ngos || []).map(n => ({
        emoji: n.emoji, name: n.name, score: `⭐ ${n.rating}`, sub: `${n.meals_served} meals`, pct: Math.min(n.meals_served / 150, 100)
      }))
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching leaderboard' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════╗
║   🍃 FoodLink AI Server (Supabase)       ║
║   URL: http://localhost:${PORT}             ║
╚══════════════════════════════════════════╝
  `);
});
