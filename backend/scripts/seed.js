require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('../src/models/User');
const fs = require('fs');

async function run() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('Please set MONGO_URI in .env');
    process.exit(1);
  }
  await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to MongoDB for seeding');

  // users
  const usersRaw = JSON.parse(fs.readFileSync('backend/data/users.json', 'utf8'));
  for (const u of usersRaw) {
    const exists = await User.findOne({ email: u.email });
    if (exists) continue;
    const hashed = await bcrypt.hash(u.password, 10);
    await User.create({ name: u.name, email: u.email, password: hashed, role: u.role || 'user' });
    console.log('Inserted user', u.email);
  }

  console.log('Seeding complete');
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
