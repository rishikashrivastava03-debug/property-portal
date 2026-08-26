const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// A Mongoose "Schema" defines the shape of a document in MongoDB.
// Think of it like a table structure, but flexible.
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true, // no two users can share an email
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 6,
    },
    // This is the KEY field for role-based access (admin vs user panel)
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    savedProperties: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Property', // reference to Property documents (favorites)
      },
    ],
  },
  { timestamps: true } // adds createdAt / updatedAt automatically
);

// Mongoose "middleware": this function runs automatically BEFORE
// a user document is saved, so we never store plain-text passwords.
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return; // skip if password unchanged
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// A helper method we can call on any user document to check login passwords
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
