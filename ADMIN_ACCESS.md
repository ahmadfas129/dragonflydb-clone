# Admin Dashboard Access Guide

## 🛡️ Admin Credentials

**Email:** `admin@dragonflydb.com`  
**Password:** `@Abc123456`

---

## 🚀 How to Access the Admin Dashboard

### **Step 1: Locate the Admin Button**

The **Admin** button has been added to the navigation bar with a purple/indigo gradient and a shield emoji (🛡️).

- **Desktop:** Look for the purple "🛡️ Admin" button in the top navigation bar
- **Mobile:** Open the mobile menu and find the "🛡️ Admin" button in the menu list

### **Step 2: Click the Admin Button**

Click on the "🛡️ Admin" button. You'll be redirected to:
```
http://localhost:3000/admin
```

### **Step 3: Login with Admin Credentials**

If you're not already logged in, you'll be redirected to the login page at:
```
http://localhost:3000/login
```

Enter the admin credentials:
- **Email:** `admin@dragonflydb.com`
- **Password:** `@Abc123456`

Click "Sign in"

### **Step 4: Access the Admin Dashboard**

After successful login, you'll be redirected to the admin dashboard at:
```
http://localhost:3000/admin
```

---

## 📊 Admin Dashboard Features

The admin dashboard includes:

### **Overview Statistics**
- **Total Users:** 12,847 users
- **Active Instances:** 2,543 Dragonfly instances
- **Operations/Sec:** 8.95M operations per second
- **Data Stored:** 42.8 TB

### **Recent Activity**
Real-time feed of recent system activities:
- New instance deployments
- Database snapshots
- Cache cluster scaling
- Memory optimizations
- Failover tests

### **Cloud Distribution**
Distribution of instances across cloud regions:
- US East (N. Virginia): 1,072 instances
- EU West (Ireland): 738 instances
- Asia Pacific (Tokyo): 733 instances

### **System Health**
Status monitoring for key services:
- Cache Engine: ✅ Operational
- Replication Service: ✅ Operational
- Monitoring System: ✅ Operational
- Backup Service: ✅ Operational

---

## 🔐 Security Features

### **Role-Based Access Control**

The admin dashboard implements role-based access control:

1. **Authentication Required:** Users must be logged in to access `/admin`
2. **Admin Role Required:** Only users with `role: 'admin'` can access the dashboard
3. **Auto-redirect:** Non-admin users are redirected to `/dashboard`
4. **Unauthenticated redirect:** Non-logged-in users are redirected to `/login`

### **Protected Route**

The `/admin` route is protected by Next.js middleware in `middleware.ts`:

```typescript
export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*", "/admin/:path*"],
};
```

---

## 🎨 Design Features

- **Purple/Indigo Gradient:** The admin dashboard uses a distinctive purple/indigo gradient theme
- **Shield Icon:** 🛡️ emoji for easy visual identification
- **Responsive Design:** Works seamlessly on mobile and desktop
- **Real-time Stats:** Dynamic statistics and activity monitoring
- **Modern UI:** Clean, professional interface with card-based layout

---

## 📝 Database Information

The admin user is automatically created when the application first starts:

```javascript
Email: 'admin@dragonflydb.com'
Password: '@Abc123456' (hashed with bcryptjs, 10 rounds)
Role: 'admin'
Name: 'Admin User'
```

---

## 🧪 Testing the Admin Dashboard

### **Test 1: Normal User Access**
1. Create a regular user account via `/signup`
2. Login with regular credentials
3. Try to access `/admin`
4. **Expected:** Redirected to `/dashboard` (access denied)

### **Test 2: Unauthenticated Access**
1. Sign out if logged in
2. Try to access `/admin` directly
3. **Expected:** Redirected to `/login` page

### **Test 3: Admin Access**
1. Login with admin credentials (`admin@dragonflydb.com` / `@Abc123456`)
2. Click the "🛡️ Admin" button or navigate to `/admin`
3. **Expected:** Full access to admin dashboard

---

## 🔧 Customization

To change the admin credentials, update the `lib/db.ts` file:

```typescript
// Create admin user if not exists
const adminEmail = 'admin@dragonflydb.com';
const adminPassword = '@Abc123456';
```

**Note:** You'll need to delete the `database.db` file and restart the server to recreate the admin user with new credentials.

---

## 🎯 Quick Access

- **Homepage:** http://localhost:3000
- **Admin Button:** Top navigation bar (purple button with shield icon)
- **Admin Dashboard:** http://localhost:3000/admin
- **Login Page:** http://localhost:3000/login

---

## ✅ Summary

✅ Admin button added to navbar (desktop and mobile)  
✅ Admin credentials: `admin@dragonflydb.com` / `@Abc123456`  
✅ Admin dashboard at `/admin` with Dragonfly branding  
✅ Role-based access control implemented  
✅ Protected route with middleware  
✅ Automatic redirect for unauthorized access  
✅ Full dashboard with stats, activity, and system health  

---

**Enjoy your admin access to Dragonfly! 🐉**
