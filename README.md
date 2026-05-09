# 🍔 Online Food Ordering System

Full-stack application built with Spring Boot (Backend) + React TypeScript (Frontend).

---

## 📁 Project Structure

```
food-ordering/
├── backend/          ← Spring Boot + MySQL
└── frontend/         ← React + TypeScript + Vite
```

---

## ✅ Prerequisites

| Tool | Version | Download |
|------|---------|----------|
| Java JDK | 17+ | https://adoptium.net |
| Maven | 3.8+ | https://maven.apache.org |
| MySQL | 8.0+ | https://dev.mysql.com/downloads |
| Node.js | 18+ | https://nodejs.org |
| VS Code | Latest | https://code.visualstudio.com |

### Recommended VS Code Extensions
- **Extension Pack for Java** (Microsoft)
- **Spring Boot Extension Pack** (VMware)
- **ESLint** (Microsoft)
- **Prettier** (Prettier.io)

---

## Database Setup
1. Open MySQL Workbench and connect to your server
2. Open a new SQL tab
3. Run: `CREATE DATABASE food_ordering_db;`
4. Go to File → Open SQL Script → select `database/food_ordering_db.sql`
5. Click the ⚡ Execute button to run it

Note your MySQL **username** and **password**

---

## ⚙️ Backend Setup (Spring Boot)

### 1. Configure Database

Open `backend/src/main/resources/application.properties` and update:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/food_ordering_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root          ← change to your MySQL username
spring.datasource.password=root          ← change to your MySQL password
```

### 2. Open in VS Code

```bash
# In VS Code, open the backend folder:
File → Open Folder → select food-ordering/backend
```

### 3. Run the Backend

**Option A — VS Code (recommended):**
- Open `FoodOrderingApplication.java`
- Click the ▶ **Run** button above `main()`

**Option B — Terminal:**
```bash
cd food-ordering/backend
./mvnw spring-boot:run        # Mac/Linux
mvnw.cmd spring-boot:run      # Windows
```

**Option C — Without mvnw:**
```bash
cd food-ordering/backend
mvn spring-boot:run
```

✅ Backend runs at: **http://localhost:8080**

> Tables are auto-created by Spring JPA on first run.

---

## 🌐 Frontend Setup (React)

### 1. Open in VS Code

```bash
# Open a new VS Code window:
File → Open Folder → select food-ordering/frontend
```

### 2. Install Dependencies

Open VS Code Terminal (Ctrl + \` ) and run:

```bash
npm install
```

### 3. Run the Frontend

```bash
npm run dev
```

✅ Frontend runs at: **http://localhost:5173**

---

## 🧪 Testing the App

### Create Admin User
- Go to http://localhost:5173/signup
- Fill in details, select **Role: Admin**
- Sign up → you'll be logged in automatically

### As Admin You Can:
- Go to **Admin** tab
- Create **Categories** (e.g., Burgers, Pizza, Drinks)
- Create **Food Items** with price, category
- View and update **Order statuses**

### Create Customer User
- Sign out, go to /signup
- Select **Role: Customer**
- Browse menu, add items to cart
- Place orders

---

## 🔗 API Endpoints Reference

### Auth
| Method | URL | Access |
|--------|-----|--------|
| POST | `/api/auth/signup` | Public |
| POST | `/api/auth/signin` | Public |

### Food Items
| Method | URL | Access |
|--------|-----|--------|
| GET | `/api/food` | Public |
| GET | `/api/food/{id}` | Public |
| GET | `/api/food/category/{id}` | Public |
| POST | `/api/food` | Admin |
| PUT | `/api/food/{id}` | Admin |
| DELETE | `/api/food/{id}` | Admin |

### Categories
| Method | URL | Access |
|--------|-----|--------|
| GET | `/api/categories` | Public |
| POST | `/api/categories` | Admin |
| PUT | `/api/categories/{id}` | Admin |
| DELETE | `/api/categories/{id}` | Admin |

### Cart
| Method | URL | Access |
|--------|-----|--------|
| GET | `/api/cart` | Customer |
| POST | `/api/cart/add` | Customer |
| PUT | `/api/cart/item/{id}` | Customer |
| DELETE | `/api/cart/item/{id}` | Customer |
| DELETE | `/api/cart/clear` | Customer |

### Orders
| Method | URL | Access |
|--------|-----|--------|
| POST | `/api/orders` | Customer |
| GET | `/api/orders/my` | Customer |
| GET | `/api/orders` | Admin |
| PUT | `/api/orders/{id}/status?status=PREPARING` | Admin |

### Payments
| Method | URL | Access |
|--------|-----|--------|
| GET | `/api/payments/order/{orderId}` | Authenticated |
| POST | `/api/payments/order/{orderId}/process` | Authenticated |

---

## 🔑 JWT Authentication

All protected endpoints require:
```
Authorization: Bearer <your-token>
```

The frontend handles this automatically via Axios interceptor.

---

## ❗ Troubleshooting

| Problem | Fix |
|---------|-----|
| Port 8080 already in use | Change `server.port=8081` in application.properties |
| MySQL connection refused | Make sure MySQL service is running |
| `mvn` not found | Use `./mvnw` instead, or install Maven |
| CORS error | Ensure backend is running on port 8080 |
| Tables not created | Check `spring.jpa.hibernate.ddl-auto=update` is set |

---

## 🏗️ Architecture

```
Frontend (React)
     ↓ HTTP + JWT
Backend (Spring Boot)
     ↓ JPA
MySQL Database
```

**Backend Layers:**
- **Controller** → handles HTTP requests
- **Service** → business logic
- **Repository** → database operations (JPA)
- **Security** → JWT filter + Spring Security
