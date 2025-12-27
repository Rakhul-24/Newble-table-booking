const mongoose = require('mongoose');
const Booking = require('./src/models/Booking');
const Table = require('./src/models/Table');
const User = require('./src/models/User');

async function testBooking() {
  try {
    // Connect to MongoDB
    await mongoose.connect('mongodb://localhost:27017/tablebooking', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Get a user and table
    const user = await User.findOne({ email: 'john@example.com' });
    const table = await Table.findOne({ name: 'Table 1' });

    if (!user || !table) {
      console.log('❌ User or table not found');
      return;
    }

    // Create a test booking
    const booking = new Booking({
      user: user._id,
      table: table._id,
      bookingDate: new Date('2025-10-25'),
      startTime: '19:00',
      endTime: '20:00',
      duration: 60,
      numberOfGuests: 2,
      status: 'confirmed'
    });

    await booking.save();
    console.log('✅ Test booking created');

    // Test availability check
    const conflictingBookings = await Booking.find({
      bookingDate: new Date('2025-10-25'),
      status: { $in: ['pending', 'confirmed'] },
      $or: [
        {
          startTime: { $lt: '20:00' },
          endTime: { $gt: '19:00' }
        }
      ]
    }).populate('table', '_id');

    console.log('📊 Conflicting bookings found:', conflictingBookings.length);
    console.log('📋 Booked table IDs:', conflictingBookings.map(b => b.table._id.toString()));

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

testBooking();
