const propertyController = require('./controllers/propertyController');

(async () => {
  const req = { params: { id: '507f1f77bcf86cd799439011' }, body: { title: 'x' }, files: {} };
  const res = {
    statusCode: 200,
    status(code) { this.statusCode = code; return this; },
    json(payload) { console.log(JSON.stringify(payload)); }
  };
  await propertyController.updateProperty(req, res);
})();
