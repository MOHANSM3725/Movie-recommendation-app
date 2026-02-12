const mongoose = require('mongoose');
require('dotenv').config();

const connectDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

const migrateLanguages = async () => {
  await connectDatabase();

  try {
    const db = mongoose.connection.db;
    const filmsCollection = db.collection('films');

    // Find all films where language is a string
    const filmsToUpdate = await filmsCollection.find({
      language: { $type: 'string' }
    }).toArray();

    console.log(`Found ${filmsToUpdate.length} films to migrate`);

    // Update each film
    for (const film of filmsToUpdate) {
      await filmsCollection.updateOne(
        { _id: film._id },
        { $set: { language: [film.language || 'English'] } }
      );
      console.log(`✅ Migrated film: ${film.title}`);
    }

    console.log('🎉 Migration complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration error:', error);
    process.exit(1);
  }
};

migrateLanguages();