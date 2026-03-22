# FoodLink AI - Login Button Fix
## Status: ✅ Approved & In Progress

### Breakdown:
- [x] **Step 1**: Create this TODO.md
- [x] **Step 2**: Edit `index_new.html` - Add IDs to login buttons ✅
- [x] **Step 3**: Edit `js/app.js` - Add `updateAuthUI()` auth logic ✅

**DEPLOY & TEST** ✅
1. `cd foodlinkAI && netlify deploy --prod --dir=.`
2. Visit https://visionary-panda-36a88c.netlify.app/
3. **Ctrl+Shift+R** hard refresh
4. Login button **below Analytics** → works!

**Local test**: `start index.html` (now fixed)
- [ ] **Step 3**: Edit `js/app.js` - Add `updateAuthUI()` auth logic
- [ ] **Step 4**: Test locally (login → verify buttons hide)
- [ ] **Step 5**: Redeploy to Netlify (`netlify deploy --prod --dir=foodlinkAI`)
- [ ] **Step 6**: Hard refresh site + verify

**Current Progress**: Starting Step 2...

**Notes**:
- Login buttons already exist below Analytics ✅
- Adding smart UX: Hide when logged in, show Profile
- Demo mode preserved (localStorage mock auth)

