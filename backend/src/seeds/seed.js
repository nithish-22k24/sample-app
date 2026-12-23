const { connectDatabase, disconnectDatabase } = require('../config/database');
const { SEED_DIY_GUIDES, SEED_MECHANICS, SEED_PROBLEMS } = require('../data/seedCatalog');
const DiyGuide = require('../models/DiyGuide');
const Mechanic = require('../models/Mechanic');
const VehicleProblem = require('../models/VehicleProblem');

async function seed() {
  const result = await connectDatabase();
  if (!result.connected) {
    console.log('MONGODB_URI is not set. Configure backend/.env before running the seed script.');
    return;
  }

  for (const problem of SEED_PROBLEMS) {
    await VehicleProblem.findOneAndUpdate(
      { slug: problem.id },
      { ...problem, slug: problem.id },
      { upsert: true, new: true }
    );
  }

  for (const mechanic of SEED_MECHANICS) {
    await Mechanic.findOneAndUpdate(
      { code: mechanic.id },
      {
        ...mechanic,
        code: mechanic.id,
        geoPoint: { type: 'Point', coordinates: [mechanic.longitude, mechanic.latitude] }
      },
      { upsert: true, new: true }
    );
  }

  for (const guide of SEED_DIY_GUIDES) {
    await DiyGuide.findOneAndUpdate(
      { slug: guide.id },
      { ...guide, slug: guide.id },
      { upsert: true, new: true }
    );
  }

  console.log(
    `Seeded ${SEED_PROBLEMS.length} problems, ${SEED_MECHANICS.length} mechanics, ${SEED_DIY_GUIDES.length} DIY guides.`
  );
  await disconnectDatabase();
}

seed().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
