# 🧪 Testing Guide for Ships REST API

## Quick Start Testing

### Step 1: Start the Server
```bash
npm install
npm run dev
```

Server should start on `http://localhost:3000`

### Step 2: Import Postman Collection
1. Open Postman
2. Click **Import** button (top left)
3. Select file: `postman/Ships-API-Collection.json`
4. Collection appears in left sidebar

### Step 3: Run Tests in Order

**IMPORTANT**: Run tests in this exact order for best results:

1. **Authentication → Login - Get Token**
   - This saves the JWT token automatically
   - All other protected routes use this token

2. **Authentication → Get Current User**
   - Verifies token is working

3. **Ships - POST Operations → POST Create Ship (Valid)**
   - Creates a ship and saves its ID
   - Other tests use this ship ID

4. **Ships - GET Operations → GET All Ships**
   - Should show the ship you just created

5. **Ships - GET Operations → GET Ship by ID (Valid)**
   - Uses the saved ship ID

6. **Ships - PUT Operations → PUT Update Ship (Valid)**
   - Updates the ship

7. **Ships - DELETE Operations → DELETE Ship (Valid)**
   - Deletes the ship

8. Run all error test cases (404, 400, 401)

## Test Scenarios Covered

### ✅ Success Scenarios
- Login and receive JWT token
- Get all ships (200 OK)
- Get ship by ID (200 OK)
- Create ship (201 Created)
- Update ship (200 OK)
- Delete ship (200 OK)

### ❌ Error Scenarios
- Login with invalid credentials (401)
- GET non-existing ship (404)
- POST without token (401)
- POST with missing name (400)
- POST with invalid email (400)
- PUT non-existing ship (404)
- DELETE non-existing ship (404)

## Running All Tests at Once

### Option 1: Collection Runner
1. Click on "Ships REST API - Complete Collection"
2. Click **Run** button
3. Click **Run Ships REST API**
4. All tests execute automatically

### Option 2: Newman (CLI)
```bash
# Install Newman
npm install -g newman

# Run collection
newman run postman/Ships-API-Collection.json
```

## Manual Testing with cURL

### 1. Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password123"}'
```

**Expected Response:**
```json
{
  "success": true,
  "token": "eyJhbGc..."
}
```

Save the token for next requests!

### 2. Create Ship (use your token)
```bash
curl -X POST http://localhost:3000/api/ships \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "SS Test Ship",
    "type": "Cargo",
    "registrationNumber": "IMO123456",
    "capacity": 45000,
    "email": "test@ship.com"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Ship created successfully",
  "data": {
    "id": 1,
    "name": "SS Test Ship",
    ...
  }
}
```

### 3. Get All Ships
```bash
curl http://localhost:3000/api/ships
```

### 4. Get Ship by ID
```bash
curl http://localhost:3000/api/ships/1
```

### 5. Update Ship
```bash
curl -X PUT http://localhost:3000/api/ships/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"name": "SS Updated Ship", "capacity": 55000}'
```

### 6. Delete Ship
```bash
curl -X DELETE http://localhost:3000/api/ships/1 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Test Data Examples

### Valid Ship Data
```json
{
  "name": "SS Maritime Explorer",
  "type": "Cargo",
  "registrationNumber": "IMO1234567",
  "capacity": 50000,
  "email": "contact@maritime.com"
}
```

### Minimal Valid Ship
```json
{
  "name": "SS Minimum"
}
```

### Invalid Ship (Missing Name)
```json
{
  "type": "Cargo",
  "registrationNumber": "IMO999"
}
```
**Expected**: 400 Bad Request

### Invalid Ship (Bad Email)
```json
{
  "name": "SS Bad Email",
  "email": "not-an-email"
}
```
**Expected**: 400 Bad Request

## Verification Checklist

After running all tests, verify:

- [ ] All POST tests show 201 status
- [ ] All GET tests show 200 status
- [ ] All PUT tests show 200 status
- [ ] All DELETE tests show 200 status
- [ ] 404 tests return "not found" message
- [ ] 400 tests return validation errors
- [ ] 401 tests return authorization errors
- [ ] Token is automatically saved after login
- [ ] Ship ID is automatically saved after creation
- [ ] All automated tests pass (green checkmarks)

## Troubleshooting

### Problem: "Authorization" error
**Solution**: Run the Login request first to get a fresh token

### Problem: "Ship not found" on valid ID
**Solution**: Create a ship first using POST request

### Problem: Tests fail after server restart
**Solution**: Data is in-memory, run tests from beginning

### Problem: Port 3000 already in use
**Solution**: 
1. Stop other processes on port 3000
2. Or change port in `.env` file
3. Update `base_url` in Postman collection

## Expected Test Results

When all tests pass, you should see:

```
✓ Status code is 200
✓ Status code is 201 Created
✓ Response has success property
✓ Token is returned
✓ Ship is created successfully
✓ Ship is updated successfully
✓ Ship is deleted successfully
✓ Status code is 404 Not Found
✓ Status code is 400 Bad Request
✓ Status code is 401 Unauthorized
```

**Total**: 20+ passing tests ✅

## Performance Testing

Test response times:
- GET requests: < 50ms
- POST requests: < 100ms
- PUT requests: < 100ms
- DELETE requests: < 50ms

## Next Steps

1. ✅ Complete all manual tests
2. ✅ Run Postman Collection Runner
3. ✅ Export collection and results
4. ✅ Document any issues found
5. ✅ Submit with GitHub repository

## Support

If tests fail:
1. Check server console for errors
2. Verify all dependencies installed
3. Check `.env` file configuration
4. Restart server with `npm run dev`
5. Clear Postman environment variables
6. Re-run from beginning

---

**Happy Testing! 🚢**
