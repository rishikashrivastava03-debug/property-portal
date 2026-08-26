const http = require('http');

const boundary = '---x';
const body = [
  `--${boundary}\r\n`,
  'Content-Disposition: form-data; name="title"\r\n\r\n',
  'Test\r\n',
  `--${boundary}--\r\n`,
].join('');

const req = http.request({
  hostname: 'localhost',
  port: 5000,
  path: '/api/properties/6a672544d1ee637668cfd25b',
  method: 'PUT',
  headers: {
    'Content-Type': `multipart/form-data; boundary=${boundary}`,
    'Authorization': 'Bearer test',
    'Content-Length': Buffer.byteLength(body),
  },
}, (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    console.log('status', res.statusCode);
    console.log(data);
  });
});

req.write(body);
req.end();
