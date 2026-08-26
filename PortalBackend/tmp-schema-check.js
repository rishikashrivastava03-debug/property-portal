const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Property = require('./models/Property');

dotenv.config();

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const props = await Property.find().limit(1);
  console.log('properties-found', props.length);

  if (props[0]) {
    const id = props[0]._id.toString();
    const updated = await Property.findByIdAndUpdate(id, { title: 'Test Update' }, { new: true, runValidators: true });
    console.log('updated-title', updated?.title);
  }

  await mongoose.disconnect();
})();
