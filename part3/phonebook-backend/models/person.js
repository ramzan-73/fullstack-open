import mongoose from 'mongoose'

const personSchema = new mongoose.Schema({
  name: {
    type: String,
    minLength: [3, 'Name must be at least 3 characters long'],
    required: [true, 'Name is required'],
    unique: true,
  },
  number: {
    type: String,
    minLength: [8, 'Number must be at least 8 characters long'],
    required: [true, 'Number is required'],
    validate: {
      validator: (v) => /^\d{2,3}-\d+$/.test(v),
      message: (props) =>
        `${props.value} is not a valid phone number (expected XX-XXXXXX or XXX-XXXXX)`,
    },
  },
})

personSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  },
})

const Person = mongoose.model('Person', personSchema)

export default Person
