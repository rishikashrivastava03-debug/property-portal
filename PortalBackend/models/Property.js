const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    // We break address into parts so search/filter by city is easy
    address: {
      street: String,
      city: { type: String, required: true },
      state: { type: String, required: true },
      zipCode: String,
    },
    // Coordinates power the map view (Leaflet pin placement + distance search)
    location: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
    },
    propertyType: {
      type: String,
      enum: ['Residential', 'Commercial', 'Land', 'Industrial'],
      default: 'Residential',
    },
    areaSqft: Number,
    bedrooms: Number,
    bathrooms: Number,

    // Regular listing photos
    images: [{ type: String }],

    // THIS is the plat/survey document field — the core feature you mentioned.
    // We store the file path here after multer saves the actual file to disk.
    platDocument: {
      fileName: String,
      filePath: String,
      uploadedAt: { type: Date, default: Date.now },
    },

    status: {
      type: String,
      enum: ['Available', 'Sold', 'Pending'],
      default: 'Available',
    },

    // Every property is linked to the admin/agent who created it
    listedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

// Adds a text index so we can do fast keyword search across these fields
propertySchema.index({ title: 'text', 'address.city': 'text', 'address.state': 'text' });

module.exports = mongoose.model('Property', propertySchema);
