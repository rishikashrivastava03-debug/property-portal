const Property = require('../models/Property');

const normalizePropertyInput = (data) => {
  const cleaned = { ...data };

  const numericFields = ['price', 'areaSqft', 'bedrooms', 'bathrooms'];
  numericFields.forEach((field) => {
    if (cleaned[field] === '' || cleaned[field] === undefined || cleaned[field] === null) {
      delete cleaned[field];
    } else {
      cleaned[field] = Number(cleaned[field]);
    }
  });

  if (cleaned.lat === '' || cleaned.lat === undefined || cleaned.lat === null) {
    delete cleaned.lat;
  } else {
    cleaned.lat = Number(cleaned.lat);
  }

  if (cleaned.lng === '' || cleaned.lng === undefined || cleaned.lng === null) {
    delete cleaned.lng;
  } else {
    cleaned.lng = Number(cleaned.lng);
  }

  if (typeof cleaned.address === 'string') {
    try {
      cleaned.address = JSON.parse(cleaned.address);
    } catch (error) {
      delete cleaned.address;
    }
  }

  if (typeof cleaned.location === 'string') {
    try {
      cleaned.location = JSON.parse(cleaned.location);
    } catch (error) {
      delete cleaned.location;
    }
  }

  return cleaned;
};

// GET /api/properties
// Supports search via query params: ?keyword=austin&minPrice=100000&maxPrice=500000&type=Residential
const getProperties = async (req, res) => {
  try {
    const { keyword, minPrice, maxPrice, propertyType, city } = req.query;

    // Build a MongoDB filter object dynamically based on what was searched
    const filter = {};

    if (keyword) {
      filter.$text = { $search: keyword }; // uses the text index we defined in the model
    }
    if (city) {
      filter['address.city'] = { $regex: city, $options: 'i' }; // case-insensitive match
    }
    if (propertyType) {
      filter.propertyType = propertyType;
    }
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const properties = await Property.find(filter).sort({ createdAt: -1 });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/properties/:id
const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate('listedBy', 'name email');
    if (!property) return res.status(404).json({ message: 'Property not found' });
    res.json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/properties  (admin only)
// Handles the uploaded plat document and property photo via req.files (added by multer middleware)
const createProperty = async (req, res) => {
  try {
    const propertyData = normalizePropertyInput({ ...req.body, listedBy: req.user._id });

    const platFile = req.files?.platDocument?.[0];
    const photoFile = req.files?.propertyPhoto?.[0];

    if (platFile) {
      propertyData.platDocument = {
        fileName: platFile.originalname,
        filePath: `/uploads/${platFile.filename}`,
      };
    }

    if (photoFile) {
      propertyData.images = [`/uploads/${photoFile.filename}`];
    }

    const property = await Property.create(propertyData);
    res.status(201).json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/properties/:id  (admin only)
const updateProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    const updates = normalizePropertyInput({ ...req.body });
    const platFile = req.files?.platDocument?.[0];
    const photoFile = req.files?.propertyPhoto?.[0];

    if (platFile) {
      updates.platDocument = {
        fileName: platFile.originalname,
        filePath: `/uploads/${platFile.filename}`,
      };
    }

    if (photoFile) {
      updates.images = [`/uploads/${photoFile.filename}`];
    }

    Object.assign(property, updates);
    await property.save();
    res.json(property);
  } catch (error) {
    console.error('Property update failed:', error);
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/properties/:id  (admin only)
const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });
    await property.deleteOne();
    res.json({ message: 'Property removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
};
