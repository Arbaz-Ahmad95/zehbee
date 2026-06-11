const Admin = require('../../models/Admin');
const generateToken = require('../../utils/generateToken');

// @desc    Auth admin & get token
// @route   POST /api/admin/auth/login
// @access  Public
const authAdmin = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const admin = await Admin.findOne({ username });

    if (admin && (await admin.matchPassword(password))) {
      const token = generateToken(admin._id);

      res.json({
        _id: admin._id,
        username: admin.username,
        token,
        message: 'Logged in successfully',
      });
    } else {
      res.status(401);
      throw new Error('Invalid username or password');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Logout admin / clear cookie
// @route   POST /api/admin/auth/logout
// @access  Public
const logoutAdmin = (req, res) => {
  res.cookie('jwt', '', {
    httpOnly: true,
    expires: new Date(0),
  });

  res.status(200).json({ message: 'Logged out successfully' });
};

// @desc    Get admin profile
// @route   GET /api/admin/auth/profile
// @access  Private
const getAdminProfile = async (req, res, next) => {
  try {
    const admin = await Admin.findById(req.admin._id);

    if (admin) {
      res.json({
        _id: admin._id,
        username: admin.username,
      });
    } else {
      res.status(404);
      throw new Error('Admin not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  authAdmin,
  logoutAdmin,
  getAdminProfile,
};
