const fs = require('fs');
const path = require('path');

(async () => {
  const formData = new URLSearchParams();
  formData.append('title', 'Test');
  formData.append('description', 'Test');
  formData.append('price', '100');
  formData.append('propertyType', 'Residential');
  formData.append('address', JSON.stringify({ city: 'Austin', state: 'TX' }));
  formData.append('location', JSON.stringify({ lat: 30.2672, lng: -97.7431 }));

  try {
    const response = await fetch('http://localhost:5000/api/properties/6a672544d1ee637668cfd25b', {
      method: 'PUT',
      headers: {
        Authorization: 'Bearer test',
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData,
    });
    const text = await response.text();
    console.log('status', response.status);
    console.log(text);
  } catch (error) {
    console.error(error);
  }
})();
