require('dotenv').config();
const mongoose = require('mongoose');
const { MONGODB_URI } = require('./src/config/environment');

console.log('🔍 Testing MongoDB Connection...');
console.log(`📍 URI: ${MONGODB_URI}`);

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB Connection Successful!');
    console.log(`   Connected to: ${mongoose.connection.host}`);
    console.log(`   Database: ${mongoose.connection.name}`);
    mongoose.connection.close();
  })
  .catch((error) => {
    console.error('❌ MongoDB Connection Failed!');
    console.error(`   Error: ${error.message}`);
    process.exit(1);
  });
