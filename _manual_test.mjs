import http from 'http'

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/v1/auth/register',
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Connection: 'close' },
}

const req = http.request(options, (res) => {
  console.log('Status:', res.statusCode)
  let data = ''
  res.on('data', (c) => (data += c))
  res.on('end', () => console.log('Body:', data))
})

req.on('error', (e) => console.error('Error:', e.message))
req.write(JSON.stringify({ name: 'Test', email: 'test@test.edu', password: 'pass123' }))
req.end()
