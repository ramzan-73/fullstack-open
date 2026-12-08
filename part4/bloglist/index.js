import mongoose from 'mongoose'
import app from './app.js'
import config from './utils/config.js'
import logger from './utils/logger.js'

if (!config.MONGODB_URI) {
  logger.error('Missing MONGODB_URI environment variable')
  process.exit(1)
}

mongoose.set('strictQuery', false)
logger.info('connecting to', config.MONGODB_URI)

mongoose
  .connect(config.MONGODB_URI)
  .then(() => {
    logger.info('connected to MongoDB')
    app.listen(config.PORT, () => {
      logger.info(`Server running on port ${config.PORT}`)
    })
  })
  .catch((error) => {
    logger.error('error connecting to MongoDB:', error.message)
    process.exit(1)
  })
