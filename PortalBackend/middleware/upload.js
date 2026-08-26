const multer = require('multer');
const path = require('path');

// multer.diskStorage tells multer WHERE and HOW to save uploaded files
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    // Prefix with timestamp so two uploads never overwrite each other
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

// Only allow images and PDFs (plats are usually PDF or scanned image)
const fileFilter = (req, file, cb) => {
  const isPhotoUpload = file.fieldname === 'propertyPhoto';
  const allowedTypes = isPhotoUpload ? /jpeg|jpg|png/ : /jpeg|jpg|png|pdf/;
  const isAllowed = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  if (isAllowed) {
    cb(null, true);
  } else {
    cb(new Error(isPhotoUpload ? 'Only image files are allowed for the property photo' : 'Only images and PDF files are allowed'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max
});

module.exports = upload;
