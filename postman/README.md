# CampusSwap API - Postman Collection

This directory contains the Postman collection and environment for testing the CampusSwap API.

## Files

- `CampusSwap-API.postman_collection.json` - Complete API collection with 18 endpoints
- `CampusSwap-Local.postman_environment.json` - Local development environment

## Import Instructions

1. Open Postman
2. Click **Import** in the top-left corner
3. Drag and drop both JSON files, or click **Upload Files** and select them
4. The collection "CampusSwap API" and environment "CampusSwap Local Environment" will appear

## Environment Setup

1. Select **"CampusSwap Local Environment"** from the environment dropdown (top-right)
2. Verify `base_url` is set to `http://localhost:5000` (default backend port)
3. The `token` variable will be populated automatically after login/register

## Testing Workflow

### 1. Start the Backend Server

```bash
cd server
npm run dev
```

The API will be available at `http://localhost:5000`

### 2. Health Check

Run **Health Check** to verify the server is running:
- Expected: `200 OK` with `{ "success": true, "data": { "status": "ok" } }`

### 3. Authentication Flow

1. **Register Student** - Creates a new account and returns a JWT token
   - Status: `201 Created`
   - Response includes `data.user` and `data.token`

2. **Login Student** - Authenticate and get a JWT token
   - Status: `200 OK`
   - Response includes `data.user` and `data.token`

3. **Set Token** - Copy the `token` from the response and:
   - Either set it in the environment variable `token`
   - Or run **Get Current User (Me)** which uses `Bearer {{token}}` header

### 4. Test Products

- **Get All Products** - Public endpoint with query params (search, category, sort, page, limit)
- **Get Product by ID** - Public endpoint
- **Create Product** - Requires auth token
- **Update Product** - Requires auth token (seller only)
- **Delete Product** - Requires auth token (seller only)
- **Mark Product as Sold** - Requires auth token (seller only)

### 5. Test Favorites (Requires Auth)

- **Add Product to Favorites** - `POST /api/v1/favorites` with `{ "productId": 1 }`
- **Get User's Favorites** - `GET /api/v1/favorites`
- **Check if Product is Favorited** - `GET /api/v1/favorites/1/check`
- **Remove Product from Favorites** - `DELETE /api/v1/favorites/1`

### 6. Test Inquiries (Requires Auth)

- **Send Product Inquiry** - `POST /api/v1/inquiries` with `{ "productId": 1, "message": "..." }`
- **Get User's Inquiries** - `GET /api/v1/inquiries`
- **Update Inquiry Status** - `PATCH /api/v1/inquiries/1/status` with `{ "status": "accepted" }` (seller only)

## Automated Tests

Each request includes automated tests that verify:

- **Status code** (200, 201, etc.)
- **Response structure**: `success`, `message`, `data`
- **Data fields** specific to each endpoint

Run the collection with **Collection Runner** to execute all tests sequentially.

## Notes

- The `token` variable must be set after login/register for authenticated endpoints
- Default `productId`, `inquiryId`, `userId` are set to `1` - update as needed
- All endpoints use the consistent response format:
  ```json
  {
    "success": true,
    "message": "Description",
    "data": { ... }
  }
  ```
- Error responses follow:
  ```json
  {
    "success": false,
    "message": "Error description"
  }
  ```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| 401 Unauthorized | Ensure `token` is set in environment after login |
| 404 Not Found | Check `base_url` and that the server is running |
| Connection refused | Start the backend server with `npm run dev` in `/server` |
| Validation errors | Check request body format matches the example |