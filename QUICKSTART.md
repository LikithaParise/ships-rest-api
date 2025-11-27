# ⚡ Quick Start Guide

## Get Started in 5 Minutes!

### Step 1: Install Dependencies (1 minute)
```bash
cd ships-rest-api
npm install
```

### Step 2: Create Environment File (30 seconds)
The `.env` file is already created with default values. If missing, create it:
```bash
echo "PORT=3000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development" > .env
```

### Step 3: Start Server (30 seconds)
```bash
npm run dev
```

You should see:
```
🚢 Ships REST API Server
📡 Server running on port 3000
🔗 API URL: http://localhost:3000
```

### Step 4: Verify It's Working (1 minute)
Open browser: http://localhost:3000

You should see:
```json
{
  "success": true,
  "message": "Ships REST API is running",
  "endpoints": {...}
}
```

### Step 5: Test with Postman (2 minutes)

1. **Open Postman**

2. **Import Collection**
   - Click "Import"
   - Select file: `postman/Ships-API-Collection.json`

3. **Run Login Request**
   - Go to: Authentication → Login - Get Token
   - Click "Send"
   - Token is saved automatically ✅

4. **Create a Ship**
   - Go to: Ships - POST Operations → POST Create Ship
   - Click "Send"
   - Ship created! ✅

5. **View All Ships**
   - Go to: Ships - GET Operations → GET All Ships
   - Click "Send"
   - See your ship! ✅

---

## 🎯 Common Commands

```bash
# Install dependencies
npm install

# Start development server (with auto-reload)
npm run dev

# Start production server
npm start

# Check Node version
node --version  # Should be v14 or higher
```

---

## 🔑 Test Credentials

**Username**: `admin`  
**Password**: `password123`

Use these to login and get your JWT token!

---

## 📱 Quick API Test

### 1. Login (get token)
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password123"}'
```

Copy the token from response!

### 2. Create Ship (use your token)
```bash
curl -X POST http://localhost:3000/api/ships \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "SS Quick Test",
    "type": "Cargo",
    "capacity": 50000
  }'
```

### 3. Get All Ships
```bash
curl http://localhost:3000/api/ships
```

---

## 🚨 Troubleshooting

### Problem: Port 3000 already in use
```bash
# Option 1: Change port in .env
PORT=3001

# Option 2: Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Option 2: Kill process on port 3000 (Mac/Linux)
lsof -ti:3000 | xargs kill
```

### Problem: npm install fails
```bash
# Clear npm cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Problem: Cannot find module
```bash
# Reinstall dependencies
npm install
```

### Problem: Postman shows "Could not get response"
- Check if server is running: `npm run dev`
- Check URL: should be `http://localhost:3000`
- Check if port is correct

---

## 📚 Important Files

| File | Purpose |
|------|---------|
| `server.js` | Main entry point |
| `package.json` | Dependencies |
| `.env` | Configuration |
| `README.md` | Full documentation |
| `postman/Ships-API-Collection.json` | Postman tests |

---

## 🎓 Learning Path

1. ✅ **Start here** - Get server running
2. ✅ **Test with Postman** - Understand API
3. ✅ **Read README.md** - Detailed docs
4. ✅ **Check TESTING.md** - Testing guide
5. ✅ **Review code** - Understand structure

---

## ✨ What You Get

- 🚀 Working REST API in 5 minutes
- 🔐 JWT authentication
- ✅ Input validation
- 🧪 Complete test suite
- 📖 Full documentation
- 🎯 Production-ready code

---

## 📞 Need Help?

1. **Check Server Logs** - Look at terminal where server is running
2. **Check README.md** - Detailed documentation
3. **Check TESTING.md** - Testing instructions
4. **Check Console** - Browser console for errors

---

## 🎉 Success Checklist

- [ ] Server starts without errors
- [ ] Browser shows "Ships REST API is running"
- [ ] Postman collection imported
- [ ] Login request works (returns token)
- [ ] Can create a ship
- [ ] Can view all ships
- [ ] All Postman tests pass

---

## Next Steps

Once everything is working:

1. ✅ Run all Postman tests
2. ✅ Read full README.md
3. ✅ Review code structure
4. ✅ Optional: Deploy to Render.com
5. ✅ Prepare submission

---

**Time to Complete**: ~5 minutes ⏱️

**Difficulty**: Easy 🟢

**You're all set! Happy coding! 🚢**
