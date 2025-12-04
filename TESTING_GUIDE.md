# 🧪 Stripe Checkout Testing Guide

## ✅ What I Fixed

The issue was that the session check wasn't properly handling the loading state. Now:

1. ✅ Added `status` check to prevent premature redirects
2. ✅ Better button text showing authentication state
3. ✅ Comprehensive console logging for debugging
4. ✅ Proper loading states

## 🚀 How to Test Stripe Checkout

### Step 1: Make Sure You're Logged In

1. Go to: `http://localhost:3000/login`
2. Login with any account (or create one at `/signup`)
3. **OR** use admin: `admin@dragonflydb.com` / `@Abc123456`

### Step 2: Go to Pricing Page

1. Navigate to: `http://localhost:3000/pricing`
2. Open **Browser Console** (F12 → Console tab)

### Step 3: Click "Subscribe Now"

Click the button on either:
- **Professional Plan** ($49/month)
- **Enterprise Plan** ($199/month)

### Step 4: Check Console Logs

You should see logs like this:

```
✅ GOOD FLOW (Logged In):
Subscribe clicked: {planId: "pro", planName: "Professional", price: 49, status: "authenticated", session: true}
Creating Stripe checkout session...
🔵 Checkout session API called
🔵 Session check: {hasSession: true, user: "your-email@example.com"}
🔵 Request data: {priceId: "price_pro_monthly", planName: "Professional"}
🔵 Creating Stripe checkout session...
✅ Stripe checkout session created: https://checkout.stripe.com/...
API Response: {url: "https://checkout.stripe.com/..."}
Redirecting to Stripe: https://checkout.stripe.com/...
```

```
❌ NOT LOGGED IN:
Subscribe clicked: {planId: "pro", planName: "Professional", price: 49, status: "unauthenticated", session: false}
Not authenticated, redirecting to login
```

### Step 5: Stripe Checkout Page

If everything works:
1. You'll be redirected to **Stripe's checkout page**
2. The URL will be `https://checkout.stripe.com/c/pay/cs_test_...`
3. You'll see the payment form

### Step 6: Test Payment

Use Stripe's test card:
- **Card Number:** `4242 4242 4242 4242`
- **Expiry:** Any future date (e.g., `12/34`)
- **CVC:** Any 3 digits (e.g., `123`)
- **ZIP:** Any 5 digits (e.g., `12345`)

### Step 7: After Payment

After successful payment:
- You'll be redirected to: `/dashboard?success=true&session_id=cs_test_...`
- You should see your dashboard with a success indicator

## 🐛 Troubleshooting

### Issue: Button Says "Sign in to Subscribe"

**Cause:** You're not logged in

**Fix:** 
1. Click the button - it will redirect to login
2. After login, you'll return to pricing page
3. Try again

### Issue: Button Stays on "Loading..."

**Cause:** Session is still loading

**Fix:** Wait 1-2 seconds and try again

### Issue: Redirects to Login Even When Logged In

**Cause:** Session not detected

**Fix:** 
1. Check browser console for logs
2. Verify you see `session: true` in the logs
3. Try refreshing the page
4. Check if cookies are enabled

### Issue: Error "You must be logged in to checkout"

**Cause:** Backend doesn't detect session

**Fix:**
1. Clear browser cookies
2. Login again
3. Try again

### Issue: Stripe API Error

**Cause:** Stripe keys invalid or API issue

**Fix:**
1. Check `.env.local` has correct Stripe keys
2. Verify keys start with `sk_test_` and `pk_test_`
3. Check server terminal for error details

## 📊 Button Text States

The button text changes based on state:

| State | Button Text |
|-------|-------------|
| Not logged in + Paid plan | "Sign in to Subscribe" |
| Loading session | "Loading..." |
| Redirecting to Stripe | "Redirecting to checkout..." |
| Free plan | "Get Started" |
| Paid plan + Logged in | "Subscribe Now" |

## ✅ Expected Behavior

### When Logged In:
1. Click "Subscribe Now"
2. Button changes to "Redirecting to checkout..."
3. Console shows API calls
4. Browser redirects to Stripe
5. You see Stripe checkout page ✅

### When NOT Logged In:
1. Button shows "Sign in to Subscribe"
2. Click button
3. Redirects to `/login?redirect=/pricing`
4. After login, returns to pricing
5. Now you can subscribe ✅

## 🎯 Quick Test Checklist

- [ ] Server is running on `http://localhost:3000`
- [ ] You are logged in (check navbar for "Dashboard" link)
- [ ] Browser console is open (F12)
- [ ] Click "Subscribe Now" on Pro or Enterprise plan
- [ ] Check console for logs
- [ ] Verify redirect to Stripe checkout page
- [ ] Test card: `4242 4242 4242 4242`

## 🆘 Still Having Issues?

1. **Check the console logs** - they show exactly what's happening
2. **Verify you're logged in** - look for "Dashboard" in navbar
3. **Check server terminal** - for API errors
4. **Try different browser** - to rule out cookie issues
5. **Clear cache and cookies** - sometimes helps

---

**Everything should now redirect properly to Stripe Checkout! 🎉**
