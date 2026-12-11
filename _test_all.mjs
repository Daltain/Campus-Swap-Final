import http from 'http'

const BASE = 'http://localhost:5000/api/v1'

let token1 = ''
let token2 = ''
let productId = ''
let passed = 0
let failed = 0

function req(method, path, body, token) {
  return new Promise((resolve, reject) => {
    const cleanPath = path.replace(/^\//, '')
    const url = new URL(cleanPath, BASE)
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: url.pathname + url.search,
      method,
      headers: { 'Content-Type': 'application/json', Connection: 'close' },
    }
    if (token) options.headers.Authorization = `Bearer ${token}`
    const r = http.request(options, (res) => {
      let data = ''
      res.on('data', (c) => (data += c))
      res.on('end', () => {
        try { resolve({ status: res.statusCode, body: JSON.parse(data) }) }
        catch { resolve({ status: res.statusCode, body: data }) }
      })
    })
    r.on('error', reject)
    r.setTimeout(10000, () => r.destroy(new Error('timeout')))
    if (body) r.write(JSON.stringify(body))
    r.end()
  })
}

function check(name, cond) {
  if (cond) { console.log(`  PASS: ${name}`); passed++ }
  else { console.log(`  FAIL: ${name}`); failed++ }
}

async function run() {
  // --- Auth tests ---
  console.log('\n=== AUTH TESTS ===')

  // Register user 1
  console.log('\n--- Register user 1 ---')
  const r1 = await req('POST', '/auth/register', {
    name: 'Test Student One',
    email: 'student1@university.edu',
    password: 'pass123',
    studentId: 'STU001',
    department: 'CSE',
  })
  console.log('  Status:', r1.status, JSON.stringify(r1.body).slice(0, 200))
  check('Register user 1 returns 201', r1.status === 201)
  check('Register returns token', !!r1.body.data?.token)
  check('Register role is student', r1.body.data?.user?.role === 'student')
  check('Register no password', !r1.body.data?.user?.password)
  token1 = r1.body.data?.token || ''

  // Register user 2
  console.log('\n--- Register user 2 ---')
  const r2 = await req('POST', '/auth/register', {
    name: 'Test Student Two',
    email: 'student2@university.edu',
    password: 'pass123',
    studentId: 'STU002',
    department: 'EEE',
  })
  console.log('  Status:', r2.status, JSON.stringify(r2.body).slice(0, 200))
  check('Register user 2 returns 201', r2.status === 201)
  token2 = r2.body.data?.token || ''

  // Duplicate email
  console.log('\n--- Duplicate email ---')
  const r3 = await req('POST', '/auth/register', {
    name: 'Dup', email: 'student1@university.edu', password: 'pass123',
  })
  console.log('  Status:', r3.status, JSON.stringify(r3.body).slice(0, 200))
  check('Duplicate email returns 400', r3.status === 400)

  // Login
  console.log('\n--- Login ---')
  const r4 = await req('POST', '/auth/login', {
    email: 'student1@university.edu', password: 'pass123',
  })
  console.log('  Status:', r4.status, JSON.stringify(r4.body).slice(0, 200))
  check('Login returns 200', r4.status === 200)
  check('Login returns token', !!r4.body.data?.token)
  token1 = r4.body.data?.token || token1

  // Wrong password
  console.log('\n--- Wrong password ---')
  const r5 = await req('POST', '/auth/login', {
    email: 'student1@university.edu', password: 'wrongpass',
  })
  console.log('  Status:', r5.status, JSON.stringify(r5.body).slice(0, 200))
  check('Wrong password returns 400', r5.status === 400)

  // GET /auth/me with token
  console.log('\n--- GET /auth/me ---')
  const r6 = await req('GET', '/auth/me', null, token1)
  console.log('  Status:', r6.status, JSON.stringify(r6.body).slice(0, 200))
  check('GET /auth/me returns 200', r6.status === 200)
  check('GET /auth/me returns user', !!r6.body.data?.user)
  check('GET /auth/me no password', !r6.body.data?.user?.password)

  // GET /auth/me without token
  console.log('\n--- GET /auth/me without token ---')
  const r7 = await req('GET', '/auth/me')
  console.log('  Status:', r7.status, JSON.stringify(r7.body).slice(0, 200))
  check('GET /auth/me without token returns 401', r7.status === 401)

  // --- Product tests ---
  console.log('\n=== PRODUCT TESTS ===')

  // GET products (public)
  console.log('\n--- GET products ---')
  const r8 = await req('GET', '/products')
  console.log('  Status:', r8.status, JSON.stringify(r8.body).slice(0, 300))
  check('GET products returns 200', r8.status === 200)
  check('GET products has products array', Array.isArray(r8.body.data?.products))
  check('GET products has pagination', !!r8.body.data?.pagination)

  // Create product as user 1
  console.log('\n--- Create product ---')
  const r9 = await req('POST', '/products', {
    title: 'Calculus Textbook',
    description: 'Used calculus textbook, like new',
    price: 1250,
    condition: 'Like New',
    image: '/images/books-stack.jpg',
    categoryId: 1,
  }, token1)
  console.log('  Status:', r9.status, JSON.stringify(r9.body).slice(0, 300))
  check('Create product returns 201', r9.status === 201)
  check('Create product returns product', !!r9.body.data?.product)
  if (r9.status === 201) productId = r9.body.data.product.id

  // Create product without auth
  console.log('\n--- Create product without auth ---')
  const r10 = await req('POST', '/products', {
    title: 'No Auth', description: 'x', price: 100, categoryId: 1,
  })
  console.log('  Status:', r10.status, JSON.stringify(r10.body).slice(0, 200))
  check('Create without auth returns 401', r10.status === 401)

  // GET product by id
  console.log('\n--- GET product by id ---')
  if (productId) {
    const r11 = await req('GET', `/products/${productId}`)
    console.log('  Status:', r11.status, JSON.stringify(r11.body).slice(0, 300))
    check('GET product by id returns 200', r11.status === 200)
    check('GET product returns product', !!r11.body.data?.product)
  }

  // Update product as owner
  console.log('\n--- Update product as owner ---')
  if (productId) {
    const r12 = await req('PUT', `/products/${productId}`, {
      title: 'Updated Calculus Textbook',
      price: 1100,
    }, token1)
    console.log('  Status:', r12.status, JSON.stringify(r12.body).slice(0, 300))
    check('Update product as owner returns 200', r12.status === 200)
    check('Update product title changed', r12.body.data?.product?.title === 'Updated Calculus Textbook')
  }

  // Update product as non-owner
  console.log('\n--- Update product as non-owner ---')
  if (productId) {
    const r13 = await req('PUT', `/products/${productId}`, { title: 'Hacked' }, token2)
    console.log('  Status:', r13.status, JSON.stringify(r13.body).slice(0, 200))
    check('Update product as non-owner returns 400', r13.status === 400)
  }

  // Mark as sold as owner
  console.log('\n--- Mark product as sold ---')
  if (productId) {
    const r14 = await req('PATCH', `/products/${productId}/sold`, {}, token1)
    console.log('  Status:', r14.status, JSON.stringify(r14.body).slice(0, 300))
    check('Mark sold returns 200', r14.status === 200)
    check('Product status is sold', r14.body.data?.product?.status === 'sold')
  }

  // Mark as sold as non-owner
  console.log('\n--- Mark sold as non-owner ---')
  if (productId) {
    const r15 = await req('PATCH', `/products/${productId}/sold`, {}, token2)
    console.log('  Status:', r15.status, JSON.stringify(r15.body).slice(0, 200))
    check('Mark sold as non-owner returns 400', r15.status === 400)
  }

  // Delete product as non-owner
  console.log('\n--- Delete product as non-owner ---')
  if (productId) {
    const r16 = await req('DELETE', `/products/${productId}`, {}, token2)
    console.log('  Status:', r16.status, JSON.stringify(r16.body).slice(0, 200))
    check('Delete as non-owner returns 400', r16.status === 400)
  }

  // Delete product as owner
  console.log('\n--- Delete product as owner ---')
  if (productId) {
    const r17 = await req('DELETE', `/products/${productId}`, {}, token1)
    console.log('  Status:', r17.status, JSON.stringify(r17.body).slice(0, 200))
    check('Delete product as owner returns 200', r17.status === 200)
  }

  // --- Favorites tests ---
  console.log('\n=== FAVORITES TESTS ===')

  // Create a new product for favorites test
  console.log('\n--- Create product for favorites ---')
  const r18 = await req('POST', '/products', {
    title: 'Test Product for Favorites',
    description: 'A test product',
    price: 500,
    condition: 'Good',
    image: '/images/test.jpg',
    categoryId: 1,
  }, token1)
  let favProductId = ''
  if (r18.status === 201) favProductId = r18.body.data.product.id

  // Add to favorites
  console.log('\n--- Add to favorites ---')
  if (favProductId) {
    const r19 = await req('POST', '/favorites', { productId: favProductId }, token1)
    console.log('  Status:', r19.status, JSON.stringify(r19.body).slice(0, 200))
    check('Add to favorites returns 201', r19.status === 201)
  }

  // Add duplicate favorite
  console.log('\n--- Add duplicate favorite ---')
  if (favProductId) {
    const r20 = await req('POST', '/favorites', { productId: favProductId }, token1)
    console.log('  Status:', r20.status, JSON.stringify(r20.body).slice(0, 200))
    check('Duplicate favorite returns 400', r20.status === 400)
  }

  // Get favorites
  console.log('\n--- Get favorites ---')
  const r21 = await req('GET', '/favorites', null, token1)
  console.log('  Status:', r21.status, JSON.stringify(r21.body).slice(0, 300))
  check('Get favorites returns 200', r21.status === 200)
  check('Get favorites has array', Array.isArray(r21.body.data?.favorites))

  // Check favorite status
  console.log('\n--- Check favorite status ---')
  if (favProductId) {
    const r22 = await req('GET', `/favorites/${favProductId}/check`, null, token1)
    console.log('  Status:', r22.status, JSON.stringify(r22.body).slice(0, 200))
    check('Check favorite returns 200', r22.status === 200)
    check('Check favorite is favorited', r22.body.data?.favorited === true)
  }

  // Remove favorite
  console.log('\n--- Remove favorite ---')
  if (favProductId) {
    const r23 = await req('DELETE', `/favorites/${favProductId}`, null, token1)
    console.log('  Status:', r23.status, JSON.stringify(r23.body).slice(0, 200))
    check('Remove favorite returns 200', r23.status === 200)
  }

  // --- Inquiry tests ---
  console.log('\n=== INQUIRY TESTS ===')

  // Create product for inquiry
  console.log('\n--- Create product for inquiry ---')
  const r24 = await req('POST', '/products', {
    title: 'Inquiry Test Product',
    description: 'For inquiry test',
    price: 300,
    condition: 'Fair',
    image: '/images/test.jpg',
    categoryId: 2,
  }, token1)
  let inquiryProductId = ''
  if (r24.status === 201) inquiryProductId = r24.body.data.product.id

  // Create inquiry as user 2 (buyer)
  console.log('\n--- Create inquiry ---')
  if (inquiryProductId) {
    const r25 = await req('POST', '/inquiries', {
      productId: inquiryProductId,
      message: 'Is this still available?',
    }, token2)
    console.log('  Status:', r25.status, JSON.stringify(r25.body).slice(0, 200))
    check('Create inquiry returns 201', r25.status === 201)
  }

  // Get inquiries as user 1 (seller)
  console.log('\n--- Get inquiries as seller ---')
  if (inquiryProductId) {
    const r26 = await req('GET', '/inquiries', null, token1)
    console.log('  Status:', r26.status, JSON.stringify(r26.body).slice(0, 300))
    check('Get inquiries returns 200', r26.status === 200)
    check('Get inquiries has array', Array.isArray(r26.body.data?.inquiries))
  }

  // Update inquiry status as seller
  console.log('\n--- Update inquiry status ---')
  if (inquiryProductId) {
    const r27 = await req('PATCH', '/inquiries/1/status', { status: 'accepted' }, token1)
    console.log('  Status:', r27.status, JSON.stringify(r27.body).slice(0, 200))
    check('Update inquiry status returns 200', r27.status === 200)
  }

  // Update inquiry status as buyer (should fail)
  console.log('\n--- Update inquiry status as buyer ---')
  const r28 = await req('PATCH', '/inquiries/1/status', { status: 'rejected' }, token2)
  console.log('  Status:', r28.status, JSON.stringify(r28.body).slice(0, 200))
  check('Update inquiry as buyer returns 403', r28.status === 403)

  console.log(`\n=== RESULTS: ${passed} passed, ${failed} failed ===`)
  process.exit(failed > 0 ? 1 : 0)
}

run().catch((e) => {
  console.error('Test error:', e.message)
  process.exit(1)
})
