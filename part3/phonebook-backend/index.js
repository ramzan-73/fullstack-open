import 'dotenv/config'
import mongoose from 'mongoose'
import app from './app.js'

const url = process.env.MONGODB_URI
if (!url) {
  console.error('Missing MONGODB_URI environment variable')
  process.exit(1)
}

mongoose.set('strictQuery', false)

mongoose
  .connect(url)
  .then(() => {
    console.log('connected to MongoDB')
    const PORT = process.env.PORT || 3001
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  })
  .catch((error) => {
    console.error('error connecting to MongoDB:', error.message)
    process.exit(1)
  })
