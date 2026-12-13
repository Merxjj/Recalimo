import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Item from './models/Item.js';

const DEMO_USER_EMAIL = 'demo@recalimo.local';

const daysAgo = (n) => new Date(Date.now() - n * 24 * 60 * 60 * 1000);

const DEMO_ITEMS = [
  {
    title: 'Black Wireless Headphones',
    description:
      'Black over-ear JBL wireless headphones were misplaced near the second-floor quiet study desks. They have a small scratch on the left ear cup. Please contact me if found.',
    category: 'Electronics',
    type: 'lost',
    imageURL: '/items/headphones.jpg',
    location: 'Central Library',
    date: daysAgo(1),
  },
  {
    title: 'Wireless Earbuds Charging Case',
    description:
      'White wireless earbuds charging case found on a bench outside the main lecture hall. The case is in good condition with a small scuff near the hinge.',
    category: 'Electronics',
    type: 'found',
    imageURL: '/items/earbuds.jpg',
    location: 'Computer Science Block',
    date: daysAgo(1),
  },
  {
    title: 'Blue Insulated Water Bottle',
    description:
      'Blue stainless-steel insulated water bottle left behind near the indoor courts after evening practice. Has a few minor dents near the base.',
    category: 'Other',
    type: 'lost',
    imageURL: '/items/water-bottle.jpg',
    location: 'Sports Complex',
    date: daysAgo(2),
  },
  {
    title: 'Black Laptop Backpack',
    description:
      'Found a black padded laptop backpack under a table in the north wing seating area. Contains a notebook and a pencil pouch inside the front pocket.',
    category: 'Accessories',
    type: 'found',
    imageURL: '/items/backpack.jpg',
    location: 'University Cafeteria',
    date: daysAgo(2),
  },
  {
    title: 'Casio Scientific Calculator',
    description:
      'Dark grey Casio scientific calculator with a protective slide-on cover. Misplaced after the morning linear algebra quiz in Room 302.',
    category: 'Electronics',
    type: 'lost',
    imageURL: '/items/calculator.jpg',
    location: 'Academic Block',
    date: daysAgo(3),
  },
  {
    title: 'Student ID Card',
    description:
      'University student ID card in a clear plastic holder with a dark lanyard. Found next to the ground-floor printing kiosk; name can be verified on claim.',
    category: 'Accessories',
    type: 'found',
    imageURL: '/items/student-id.jpg',
    location: 'Central Library',
    date: daysAgo(3),
  },
  {
    title: 'Grey Pullover Hoodie',
    description:
      'Medium heather grey cotton hoodie left on the back of a seat near the stage left exit after the guest seminar.',
    category: 'Clothing',
    type: 'lost',
    imageURL: '/items/hoodie.jpg',
    location: 'Main Auditorium',
    date: daysAgo(4),
  },
  {
    title: 'Silver Analog Wristwatch',
    description:
      'Silver metal-strap wristwatch with a clean white dial, found near the covered bicycle stands by the east gate. Keeps accurate time.',
    category: 'Accessories',
    type: 'found',
    imageURL: '/items/wristwatch.jpg',
    location: 'Parking Area',
    date: daysAgo(5),
  },
  {
    title: '65W USB-C Laptop Charger',
    description:
      'White USB-C laptop power adapter with a neatly coiled cable. Found plugged into the wall outlet along the window counter.',
    category: 'Electronics',
    type: 'found',
    imageURL: '/items/charger.jpg',
    location: 'University Cafeteria',
    date: daysAgo(5),
  },
  {
    title: 'Set of Room & Locker Keys',
    description:
      'Keyring with two brass keys and a small metal tag. Dropped somewhere between the main entrance and the locker corridor.',
    category: 'Accessories',
    type: 'lost',
    imageURL: '/items/keys.jpg',
    location: 'Sports Complex',
    date: daysAgo(6),
  },
  {
    title: 'Brown Leather Wallet',
    description:
      'Slim brown leather bifold wallet found on a bench outside the main parking lot. Turned in intact; owner can identify contents to claim.',
    category: 'Accessories',
    type: 'found',
    imageURL: '/items/wallet.jpg',
    location: 'Parking Area',
    date: daysAgo(6),
  },
  {
    title: 'Spiral Algorithms Notebook',
    description:
      'A4 spiral-bound notebook filled with handwritten data structures and graph theory notes. Left on the back row desk after lab hours.',
    category: 'Books',
    type: 'lost',
    imageURL: '/items/notebook.jpg',
    location: 'Computer Science Block',
    date: daysAgo(7),
  },
  {
    title: 'Black Smartphone',
    description:
      'Black smartphone in a matte dark case found near the registration desk after the afternoon workshop. Screen is locked.',
    category: 'Electronics',
    type: 'found',
    imageURL: '/items/smartphone.jpg',
    location: 'Main Auditorium',
    date: daysAgo(8),
  },
  {
    title: 'Canvas Pencil Pouch',
    description:
      'Compact zippered pencil pouch containing pens, a highlighter, and a small ruler. Misplaced in Lecture Hall B.',
    category: 'Other',
    type: 'lost',
    imageURL: '/items/pencil-pouch.jpg',
    location: 'Academic Block',
    date: daysAgo(9),
  },
];

const clearDemoData = async () => {
  const deletedItems = await Item.deleteMany({ isDemo: true });
  const deletedUsers = await User.deleteMany({ isDemo: true });
  console.log(
    `Cleared ${deletedItems.deletedCount} demo items and ${deletedUsers.deletedCount} demo user(s).`
  );
};

const seedDemoData = async () => {
  let demoUser = await User.findOne({ email: DEMO_USER_EMAIL, isDemo: true });

  if (!demoUser) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('DemoAccount#2026', salt);
    demoUser = await User.create({
      name: 'Recalimo Demo',
      email: DEMO_USER_EMAIL,
      password: hashedPassword,
      isDemo: true,
    });
    console.log('Created system demo user:', demoUser.email);
  } else {
    console.log('System demo user already exists:', demoUser.email);
  }

  let inserted = 0;
  let skipped = 0;

  for (const itemData of DEMO_ITEMS) {
    const exists = await Item.findOne({ title: itemData.title, isDemo: true });
    if (exists) {
      skipped++;
      continue;
    }

    await Item.create({
      ...itemData,
      status: 'active',
      postedBy: demoUser._id,
      isDemo: true,
    });
    inserted++;
  }

  console.log(`Seed complete: ${inserted} demo item(s) inserted, ${skipped} already existed.`);
};

const run = async () => {
  if (!process.env.MONGO_URI) {
    console.error('MONGO_URI is missing in server/.env');
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    if (process.argv.includes('--clear')) {
      await clearDemoData();
    } else {
      await seedDemoData();
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
};

run();
