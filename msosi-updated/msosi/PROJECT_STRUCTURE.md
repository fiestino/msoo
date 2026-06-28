# Msosi - Project Structure

## Full Directory Tree

```
msosi/
├── .gitignore
├── PROJECT_STRUCTURE.md
├── README.md
│
├── client/                          # Frontend (React + TypeScript + Tailwind)
│   ├── index.html                   # HTML entry point (Google Fonts, PWA manifest)
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts               # Vite config with Tailwind & API proxy
│   │
│   ├── public/
│   │   ├── favicon.svg              # Msosi favicon (orange gradient M)
│   │   └── manifest.json            # PWA manifest
│   │
│   └── src/
│       ├── main.tsx                  # React entry point
│       ├── App.tsx                   # Router & layout wrapper
│       ├── index.css                 # Tailwind + custom theme + utilities
│       │
│       ├── types/
│       │   └── index.ts             # TypeScript interfaces (User, Order, FoodItem, etc.)
│       │
│       ├── stores/
│       │   ├── authStore.ts         # Zustand auth store (login/logout/persist)
│       │   └── cartStore.ts         # Zustand cart store (add/remove/quantity)
│       │
│       ├── lib/
│       │   ├── mockData.ts          # Sample data (foods, restaurants, categories, orders)
│       │   └── utils.ts             # Utility functions (formatPrice, formatDate, etc.)
│       │
│       ├── components/
│       │   ├── layout/
│       │   │   ├── Navbar.tsx       # Top navigation bar (desktop + mobile)
│       │   │   ├── BottomNav.tsx    # Mobile bottom navigation
│       │   │   └── Footer.tsx       # Site footer with links & contacts
│       │   │
│       │   └── home/
│       │       ├── Hero.tsx         # Hero section with search bar
│       │       ├── PromoBanners.tsx # Promotional banner cards
│       │       ├── Categories.tsx   # Category grid with Lucide icons
│       │       ├── PopularFoods.tsx # Popular items section
│       │       ├── AllFoods.tsx     # All foods with category filter
│       │       ├── FoodCard.tsx     # Food card component (used across pages)
│       │       └── RestaurantCards.tsx # Restaurant cards grid
│       │
│       └── pages/
│           ├── HomePage.tsx         # Landing page (Hero + Promos + Categories + Foods)
│           ├── LoginPage.tsx        # Login (email/phone + password + social)
│           ├── SignupPage.tsx       # Registration + OTP verification
│           ├── SearchPage.tsx       # Search with filters & sorting
│           ├── CartPage.tsx         # Shopping cart with quantity controls
│           ├── CheckoutPage.tsx     # 3-step checkout (address → payment → confirm)
│           ├── OrdersPage.tsx       # Order history list
│           ├── OrderTrackingPage.tsx # Live order tracking with status steps
│           ├── FoodDetailPage.tsx   # Food item detail + add to cart
│           ├── RestaurantPage.tsx   # Restaurant profile + menu
│           ├── RestaurantsPage.tsx  # All restaurants listing
│           ├── FavoritesPage.tsx    # Saved favorites
│           ├── ProfilePage.tsx      # User profile & settings menu
│           ├── ChatPage.tsx         # Real-time chat (customer ↔ rider)
│           ├── NotificationsPage.tsx # Notifications list
│           ├── RestaurantDashboard.tsx # Restaurant owner dashboard
│           ├── RiderDashboard.tsx   # Delivery rider dashboard
│           └── AdminDashboard.tsx   # Admin dashboard (users, analytics, security)
│
└── server/                          # Backend (Node.js + Express + TypeScript)
    ├── package.json
    ├── tsconfig.json
    ├── .env.example
    │
    └── src/
        ├── index.ts                 # Express + Socket.io server entry
        │
        ├── config/
        │   └── database.ts         # PostgreSQL connection pool + schema init
        │
        ├── middleware/
        │   └── auth.ts             # JWT authentication + role-based access
        │
        ├── routes/
        │   ├── auth.ts             # Register, Login, Get current user
        │   ├── orders.ts           # CRUD orders + status updates (no cancellation)
        │   ├── restaurants.ts      # Restaurant CRUD + menu + stats
        │   └── foods.ts            # Food search & retrieval
        │
        ├── models/                  # (For future ORM models)
        ├── services/                # (For future business logic)
        └── utils/                   # (For future utilities)
```

## Key File Paths

### Frontend Pages
| Page | Path | File |
|------|------|------|
| Home | `/` | `client/src/pages/HomePage.tsx` |
| Login | `/login` | `client/src/pages/LoginPage.tsx` |
| Sign Up | `/signup` | `client/src/pages/SignupPage.tsx` |
| Search | `/search` | `client/src/pages/SearchPage.tsx` |
| Cart | `/cart` | `client/src/pages/CartPage.tsx` |
| Checkout | `/checkout` | `client/src/pages/CheckoutPage.tsx` |
| Orders | `/orders` | `client/src/pages/OrdersPage.tsx` |
| Order Tracking | `/order/:id` | `client/src/pages/OrderTrackingPage.tsx` |
| Food Detail | `/food/:id` | `client/src/pages/FoodDetailPage.tsx` |
| Restaurant | `/restaurant/:id` | `client/src/pages/RestaurantPage.tsx` |
| All Restaurants | `/restaurants` | `client/src/pages/RestaurantsPage.tsx` |
| Favorites | `/favorites` | `client/src/pages/FavoritesPage.tsx` |
| Profile | `/profile` | `client/src/pages/ProfilePage.tsx` |
| Chat | `/chat` | `client/src/pages/ChatPage.tsx` |
| Notifications | `/notifications` | `client/src/pages/NotificationsPage.tsx` |
| Restaurant Dashboard | `/restaurant/dashboard` | `client/src/pages/RestaurantDashboard.tsx` |
| Rider Dashboard | `/rider/dashboard` | `client/src/pages/RiderDashboard.tsx` |
| Admin Dashboard | `/admin/dashboard` | `client/src/pages/AdminDashboard.tsx` |

### Backend API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/foods` | Search/list foods |
| GET | `/api/foods/:id` | Get food details |
| GET | `/api/restaurants` | List restaurants |
| GET | `/api/restaurants/:id` | Get restaurant + menu |
| POST | `/api/restaurants` | Create restaurant |
| POST | `/api/restaurants/:id/menu` | Add menu item |
| GET | `/api/restaurants/:id/stats` | Restaurant stats |
| POST | `/api/orders` | Create order |
| GET | `/api/orders` | Get user's orders |
| GET | `/api/orders/:id` | Get order details |
| PATCH | `/api/orders/:id/status` | Update order status |
| GET | `/api/health` | Health check |

### Socket.io Events
| Event | Direction | Description |
|-------|-----------|-------------|
| `join` | Client → Server | Join user's notification room |
| `join-order` | Client → Server | Join order tracking room |
| `chat-message` | Client → Server | Send chat message |
| `new-message` | Server → Client | Receive chat message |
| `order-status-update` | Client → Server | Update order status |
| `status-updated` | Server → Client | Order status changed |
| `rider-location` | Client → Server | Rider location update |
| `rider-location-updated` | Server → Client | Rider location changed |
| `notification` | Server → Client | Push notification |
