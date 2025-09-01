const express = require('express');
const path = require('path');
const multer = require('multer');
const fs = require('fs');
// simple JSON file DB to avoid native build deps
const dbFile = path.join(__dirname, 'data', 'db.json');

function readDB() {
  if (!fs.existsSync(dbFile)) return { users: [], services: [], terms: [] };
  return JSON.parse(fs.readFileSync(dbFile, 'utf8'));
}

function writeDB(data) {
  fs.writeFileSync(dbFile, JSON.stringify(data, null, 2));
}

const app = express();
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use('/static', express.static(path.join(__dirname, 'public')));
app.use(express.json());

// simple auth helpers (JWT)
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';

function generateToken(user) {
  return jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
}

function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'missing token' });
  const parts = auth.split(' ');
  if (parts.length !== 2) return res.status(401).json({ error: 'malformed token' });
  try {
    const payload = jwt.verify(parts[1], JWT_SECRET);
    req.user = payload;
    next();
  } catch (e) {
    return res.status(401).json({ error: 'invalid token' });
  }
}

// setup uploads
const uploadDir = path.join(__dirname, 'public', 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// init sqlite

if (!fs.existsSync(path.join(__dirname, 'data'))) fs.mkdirSync(path.join(__dirname, 'data'));
if (!fs.existsSync(dbFile)) {
  const now = Math.floor(Date.now() / 1000);
  const seed = {
    users: [
      { id: 1, username: 'admin', email: 'admin@example.com', password: 'admin', role: 'admin' }
    ],
    services: [
      { id: 1, label: 'مثال: استخراج بطاقة إعاقة', description: 'وصف تجريبي', image: 'service.jpg', video: 'service.mp4', created_at: now, updated_at: now, created_by: 1, status: 1 },
      { id: 2, label: 'مثال: تجديد بطاقة', description: 'وصف تجريبي', image: null, video: null, created_at: now, updated_at: now, created_by: 1, status: 1 }
    ],
    terms: []
  };
  writeDB(seed);
}

// routes
app.get('/', (req, res) => res.redirect('/services'));

app.get('/dashboard', (req, res) => {
  const dbx = readDB();
  res.render('dashboard', { services: dbx.services || [], terms: dbx.terms || [], users: dbx.users || [] });
});

// users management (minimal)
app.get('/users', (req, res) => {
  const dbx = readDB();
  const users = dbx.users || [];
  res.render('users', { users });
});

app.get('/users/new', (req, res) => res.render('users_new'));

app.post('/users', (req, res) => {
  const dbx = readDB();
  const { username, email, password, role } = req.body;
  const id = (dbx.users.reduce((m,u)=>Math.max(m,u.id),0) || 0) + 1;
  dbx.users.push({ id, username, email, password, role });
  writeDB(dbx);
  res.redirect('/users');
});

// export CSV for services
app.get('/export/services', (req, res) => {
  const dbx = readDB();
  const services = dbx.services || [];
  const csv = ['id,label,description,image,video,created_at,status']
    .concat(services.map(s => `${s.id},"${(s.label||'').replace(/"/g,'""')}","${(s.description||'').replace(/"/g,'""')}",${s.image||''},${s.video||''},${s.created_at||''},${s.status||''}`))
    .join('\n');
  res.setHeader('Content-disposition', 'attachment; filename=services.csv');
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.send(csv);
});

// services list
app.get('/services', (req, res) => {
  const dbx = readDB();
  const services = (dbx.services || []).slice().reverse();
  res.render('services/index', { services });
});

app.get('/services/new', (req, res) => res.render('services/new'));

app.post('/services', upload.fields([{ name: 'image', maxCount: 1 }, { name: 'video', maxCount: 1 }]), (req, res) => {
  const dbx = readDB();
  const { label, description } = req.body;
  const category = req.body.category || null;
  const status = parseInt(req.body.status || '1', 10);
  const image = req.files['image'] ? req.files['image'][0].filename : null;
  const video = req.files['video'] ? req.files['video'][0].filename : null;
  const now = Math.floor(Date.now() / 1000);
  const id = (dbx.services.reduce((m,s)=>Math.max(m,s.id), 0) || 0) + 1;
  dbx.services.push({ id, label, description, image, video, category, created_at: now, updated_at: now, created_by: 1, status });
  writeDB(dbx);
  res.redirect('/services');
});

app.get('/services/:id/edit', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const dbx = readDB();
  const service = (dbx.services || []).find(s => s.id === id);
  if (!service) return res.status(404).send('Not found');
  res.render('services/edit', { service });
});

app.post('/services/:id', upload.fields([{ name: 'image', maxCount: 1 }, { name: 'video', maxCount: 1 }]), (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { label, description } = req.body;
  const category = req.body.category || null;
  const status = parseInt(req.body.status || '1', 10);
  const dbx = readDB();
  const service = (dbx.services || []).find(s => s.id === id);
  if (!service) return res.status(404).send('Not found');
  const image = req.files['image'] ? req.files['image'][0].filename : service.image;
  const video = req.files['video'] ? req.files['video'][0].filename : service.video;
  const now = Math.floor(Date.now() / 1000);
  Object.assign(service, { label, description, image, video, category, updated_at: now, updated_by: 1, status });
  writeDB(dbx);
  res.redirect('/services');
});

app.post('/services/:id/delete', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const dbx = readDB();
  dbx.services = (dbx.services || []).filter(s => s.id !== id);
  writeDB(dbx);
  res.redirect('/services');
});

// terms
app.get('/terms', (req, res) => {
  const dbx = readDB();
  const terms = (dbx.terms || []).slice().reverse();
  res.render('terms/index', { terms });
});

app.get('/terms/new', (req, res) => res.render('terms/new'));

app.post('/terms', upload.fields([{ name: 'images', maxCount: 10 }, { name: 'video', maxCount: 1 }]), (req, res) => {
  const dbx = readDB();
  const { label, description } = req.body;
  const images = req.files['images'] ? req.files['images'].map(f => f.filename) : [];
  const video = req.files['video'] ? req.files['video'][0].filename : null;
  const now = Math.floor(Date.now() / 1000);
  const id = (dbx.terms.reduce((m,t)=>Math.max(m,t.id), 0) || 0) + 1;
  dbx.terms.push({ id, label, description, images, video, created_at: now, updated_at: now, created_by: 1, status: 1 });
  writeDB(dbx);
  res.redirect('/terms');
});

app.get('/terms/:id/edit', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const dbx = readDB();
  const term = (dbx.terms || []).find(t => t.id === id);
  if (!term) return res.status(404).send('Not found');
  res.render('terms/edit', { term });
});

app.post('/terms/:id', upload.fields([{ name: 'images', maxCount: 10 }, { name: 'video', maxCount: 1 }]), (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { label, description } = req.body;
  const dbx = readDB();
  const term = (dbx.terms || []).find(t => t.id === id);
  if (!term) return res.status(404).send('Not found');
  const images = req.files['images'] ? req.files['images'].map(f => f.filename) : (term.images || []);
  const video = req.files['video'] ? req.files['video'][0].filename : term.video;
  const now = Math.floor(Date.now() / 1000);
  Object.assign(term, { label, description, images, video, updated_at: now });
  writeDB(dbx);
  res.redirect('/terms');
});

app.post('/terms/:id/delete', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const dbx = readDB();
  dbx.terms = (dbx.terms || []).filter(t => t.id !== id);
  writeDB(dbx);
  res.redirect('/terms');
});

// --------------------- API JSON (mobile) ---------------------

// Auth: register (minimal) and login
app.post('/api/auth/register', (req, res) => {
  const { username, email, password, role } = req.body;
  if (!username || !email || !password) return res.status(400).json({ error: 'missing fields' });
  const dbx = readDB();
  if ((dbx.users||[]).find(u=>u.email===email)) return res.status(409).json({ error: 'email_exists' });
  const id = (dbx.users.reduce((m,u)=>Math.max(m,u.id),0) || 0) + 1;
  const hash = bcrypt.hashSync(password, 8);
  const user = { id, username, email, password: hash, role: role || 'editor' };
  dbx.users.push(user);
  writeDB(dbx);
  res.json({ id: user.id, username: user.username });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'missing_fields' });
  const dbx = readDB();
  const user = (dbx.users||[]).find(u=>u.email===email || u.username===email);
  if (!user) return res.status(401).json({ error: 'invalid_credentials' });
  if (!bcrypt.compareSync(password, user.password)) return res.status(401).json({ error: 'invalid_credentials' });
  const token = generateToken(user);
  res.json({ token, user: { id: user.id, username: user.username, role: user.role } });
});

// Helper: paginated list utility
function paginate(arr, page, perPage) {
  const p = Math.max(1, parseInt(page||1,10));
  const pp = Math.max(1, parseInt(perPage||20,10));
  const total = arr.length;
  const pages = Math.ceil(total/pp);
  const start = (p-1)*pp;
  return { data: arr.slice(start,start+pp), page: p, perPage: pp, total, pages };
}

// Services API
app.get('/api/services', (req, res) => {
  const dbx = readDB();
  let items = dbx.services || [];
  const q = req.query.q;
  if (q) items = items.filter(s => (s.label||'').toLowerCase().includes(q.toLowerCase()) || (s.description||'').toLowerCase().includes(q.toLowerCase()));
  // sort newest first
  items = items.slice().sort((a,b)=> (b.created_at||0) - (a.created_at||0));
  const out = paginate(items, req.query.page, req.query.perPage);
  // map media urls
  out.data = out.data.map(s => ({ ...s, image_url: s.image? `/static/uploads/${s.image}` : null, video_url: s.video? `/static/uploads/${s.video}` : null }));
  res.json(out);
});

app.get('/api/services/:id', (req, res) => {
  const dbx = readDB();
  const s = (dbx.services||[]).find(x => x.id === parseInt(req.params.id,10));
  if (!s) return res.status(404).json({ error: 'not_found' });
  res.json({ ...s, image_url: s.image? `/static/uploads/${s.image}` : null, video_url: s.video? `/static/uploads/${s.video}` : null });
});

// Terms API
app.get('/api/terms', (req, res) => {
  const dbx = readDB();
  let items = dbx.terms || [];
  const q = req.query.q;
  if (q) items = items.filter(t => (t.label||'').toLowerCase().includes(q.toLowerCase()) || (t.description||'').toLowerCase().includes(q.toLowerCase()));
  items = items.slice().sort((a,b)=> (b.created_at||0) - (a.created_at||0));
  const out = paginate(items, req.query.page, req.query.perPage);
  out.data = out.data.map(t => ({ ...t, images_url: (t.images||[]).map(i=>`/static/uploads/${i}`), video_url: t.video? `/static/uploads/${t.video}` : null }));
  res.json(out);
});

app.get('/api/terms/:id', (req, res) => {
  const dbx = readDB();
  const t = (dbx.terms||[]).find(x => x.id === parseInt(req.params.id,10));
  if (!t) return res.status(404).json({ error: 'not_found' });
  res.json({ ...t, images_url: (t.images||[]).map(i=>`/static/uploads/${i}`), video_url: t.video? `/static/uploads/${t.video}` : null });
});

// Protected endpoints example: create/update content (require auth)
app.post('/api/services', authMiddleware, upload.fields([{ name: 'image', maxCount: 1 }, { name: 'video', maxCount: 1 }]), (req, res) => {
  const dbx = readDB();
  const now = Math.floor(Date.now()/1000);
  const id = (dbx.services.reduce((m,s)=>Math.max(m,s.id),0) || 0) + 1;
  const image = req.files['image'] ? req.files['image'][0].filename : null;
  const video = req.files['video'] ? req.files['video'][0].filename : null;
  const svc = { id, label: req.body.label||'', description: req.body.description||'', image, video, category: req.body.category||null, created_at: now, updated_at: now, created_by: req.user.id, status: parseInt(req.body.status||'1',10) };
  dbx.services.push(svc);
  writeDB(dbx);
  res.json(svc);
});

app.post('/api/terms', authMiddleware, upload.fields([{ name: 'images', maxCount: 10 }, { name: 'video', maxCount: 1 }]), (req, res) => {
  const dbx = readDB();
  const now = Math.floor(Date.now()/1000);
  const id = (dbx.terms.reduce((m,t)=>Math.max(m,t.id),0) || 0) + 1;
  const images = req.files['images'] ? req.files['images'].map(f=>f.filename) : [];
  const video = req.files['video'] ? req.files['video'][0].filename : null;
  const term = { id, label: req.body.label||'', description: req.body.description||'', images, video, created_at: now, updated_at: now, created_by: req.user.id, status: parseInt(req.body.status||'1',10) };
  dbx.terms.push(term);
  writeDB(dbx);
  res.json(term);
});

// Users list (admin only)
app.get('/api/users', authMiddleware, (req, res) => {
  // very simple role check
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'forbidden' });
  const dbx = readDB();
  const users = (dbx.users||[]).map(u=>({ id: u.id, username: u.username, email: u.email, role: u.role }));
  res.json(users);
});

app.listen(port, () => console.log(`Dashboard running on http://localhost:${port}`));
