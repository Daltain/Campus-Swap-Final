require('dotenv').config()

const mongodbUri = process.env.MONGODB_URI

if (!mongodbUri) {
  throw new Error('MONGODB_URI is not defined. Set it in .env or your environment before running migrations.')
}

const config = {
  mongodb: {
    url: mongodbUri,
    databaseName: process.env.MONGODB_DB_NAME || 'campusswap',
    options: {},
  },
  migrationsDir: 'migrations',
  changelogCollectionName: 'changelog',
  migrationFileExtension: '.js',
  useFileHash: false,
  moduleSystem: 'esm',
}

module.exports = config
