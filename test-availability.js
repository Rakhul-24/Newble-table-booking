const mongoose = require('mongoose');
const Booking = require('./src/models/Booking');
const Table = require('./src/models/Table');
const User = require('./src/models/User');

async function testAvailability() {
  try {
    // Connect to MongoDB
    await mongoose.connect('mongodb://localhost:27017/tablebooking', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Get a user and table
    const user = await User.findOne({ email: 'john@example.com' });
    const table1 = await Table.findOne({ name: 'Table 1' });
    const table2 = await Table.findOne({ name: 'Table 2' });

    if (!user || !table1 || !table2) {
      console.log('❌ User or tables not found');
      return;
    }

    // Create test bookings
    const booking1 = new Booking({
      user: user._id,
      table: table1._id,
      bookingDate: new Date('2025-10-25'),
      startTime: '19:00',
      endTime: '20:00',
      duration: 60,
      numberOfGuests: 2,
      status: 'confirmed'
    });

    const booking2 = new Booking({
      user: user._id,
      table: table2._id,
      bookingDate: new Date('2025-10-25'),
      startTime: '20:00',
      endTime: '21:00',
      duration: 60,
      numberOfGuests: 2,
      status: 'confirmed'
    });

    await booking1.save();
    await booking2.save();
    console.log('✅ Test bookings created');

    // Test availability for different time slots
    console.log('\n📊 Testing availability for 2025-10-25:');
    
    // Test 19:00-20:00 (should show Table 1 as booked)
    console.log('\n🕐 Time slot 19:00-20:00:');
    const conflicting1 = await Booking.find({
      bookingDate: new Date('2025-10-25'),
      status: { $in: ['pending', 'confirmed'] },
      $or: [
        {
          startTime: { $lt: '20:00' },
          endTime: { $gt: '19:00' }
        }
      ]
    }).populate('table', '_id name');
    
    console.log('Booked tables:', conflicting1.map(b => b.table.name));

    // Test 20:00-21:00 (should show Table 2 as booked)
    console.log('\n🕐 Time slot 20:00-21:00:');
    const conflicting2 = await Booking.find({
      bookingDate: new Date('2025-10-25'),
      status: { $in: ['pending', 'confirmed'] },
      $or: [
        {
          startTime: { $lt: '21:00' },
          endTime: { $gt: '20:00' }
        }
      ]
    }).populate('table', '_id name');
    
    console.log('Booked tables:', conflicting2.map(b => b.table.name));

    // Test 18:00-19:00 (should show no conflicts)
    console.log('\n🕐 Time slot 18:00-19:00:');
    const conflicting3 = await Booking.find({
      bookingDate: new Date('2025-10-25'),
      status: { $in: ['pending', 'confirmed'] },
      $or: [
        {
          startTime: { $lt: '19:00' },
          endTime: { $gt: '18:00' }
        }
      ]
    }).populate('table', '_id name');
    
    console.log('Booked tables:', conflicting3.map(b => b.table.name));

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

testAvailability();
