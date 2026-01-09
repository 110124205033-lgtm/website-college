const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB Connection
const MONGODB_URI = 'mongodb+srv://mohaneswaran06_db_user:uzMTJEJKpGB1fBbW@cluster0.ndnpuyt.mongodb.net/mechfil_registrations?retryWrites=true&w=majority';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ Connected to MongoDB Atlas');
})
.catch((error) => {
  console.error('❌ MongoDB connection error:', error);
});

// Registration Schema
const registrationSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  department: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: true
  },
  year: {
    type: String,
    required: true
  },
  event: {
    type: String,
    required: true
  },
  teamMembers: {
    type: String,
    default: ''
  },
  message: {
    type: String,
    default: ''
  },
  registrationDate: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    default: 'pending'
  }
});

// Registration Model
const Registration = mongoose.model('Registration', registrationSchema);

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'MECHFIL 2026 Registration API' });
});

// Registration endpoint
app.post('/api/register', async (req, res) => {
  try {
    const {
      fullName,
      department,
      email,
      phone,
      year,
      event,
      teamMembers,
      message
    } = req.body;

    // Validate required fields
    if (!fullName || !department || !email || !phone || !year || !event) {
      return res.status(400).json({
        success: false,
        message: 'All required fields must be filled'
      });
    }

    // Check if email already exists
    const existingRegistration = await Registration.findOne({ email });
    if (existingRegistration) {
      return res.status(400).json({
        success: false,
        message: 'This email is already registered'
      });
    }

    // Create new registration
    const newRegistration = new Registration({
      fullName,
      department,
      email,
      phone,
      year,
      event,
      teamMembers: teamMembers || '',
      message: message || ''
    });

    await newRegistration.save();

    console.log('✅ New registration saved:', newRegistration.fullName, '-', newRegistration.event);

    res.status(201).json({
      success: true,
      message: 'Registration successful! You will receive a confirmation email soon.',
      registrationId: newRegistration._id
    });

  } catch (error) {
    console.error('❌ Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Registration failed. Please try again.'
    });
  }
});

// Get all registrations (admin endpoint)
app.get('/api/registrations', async (req, res) => {
  try {
    const registrations = await Registration.find().sort({ registrationDate: -1 });
    res.json({
      success: true,
      count: registrations.length,
      data: registrations
    });
  } catch (error) {
    console.error('❌ Error fetching registrations:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch registrations'
    });
  }
});

// Get registration by ID
app.get('/api/registration/:id', async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);
    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found'
      });
    }
    res.json({
      success: true,
      data: registration
    });
  } catch (error) {
    console.error('❌ Error fetching registration:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch registration'
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Server error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 MECHFIL 2026 Server running on port ${PORT}`);
  console.log(`📱 API endpoints:`);
  console.log(`   POST /api/register - Register for events`);
  console.log(`   GET  /api/registrations - Get all registrations`);
  console.log(`   GET  /api/registration/:id - Get specific registration`);
});
