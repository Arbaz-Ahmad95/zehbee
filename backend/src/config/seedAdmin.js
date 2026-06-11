const Admin = require('../models/Admin');

const seedAdmin = async () => {
  try {
    const adminUsername = process.env.ADMIN_USERNAME;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminUsername || !adminPassword) {
      console.log('Admin credentials not found in environment variables. Skipping seed.');
      return;
    }

    const adminExists = await Admin.findOne({ username: adminUsername });

    if (!adminExists) {
      await Admin.create({
        username: adminUsername,
        password: adminPassword,
      });
      console.log('Admin user seeded successfully!');
    } else {
      console.log('Admin user already exists.');
    }
  } catch (error) {
    console.error('Error seeding admin user:', error);
  }
};

module.exports = seedAdmin;
