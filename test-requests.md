# Приклади тестових запитів для перевірки функціональності

## REST API запити

### Auth

```bash
# Реєстрація нового користувача
POST /api/auth/register
{
  "email": "admin@example.com",
  "password": "password123"
}

# Логін
POST /api/auth/login
{
  "email": "admin@example.com",
  "password": "password123"
}
```

### Users (лише для адмінів)

```bash
# Отримання списку користувачів
GET /api/users
Authorization: Bearer <token>

# Створення користувача
POST /api/users
Authorization: Bearer <token>
{
  "email": "user@example.com",
  "password": "password123",
  "role": "manager"
}

# Отримання конкретного користувача
GET /api/users/:id
Authorization: Bearer <token>

# Оновлення користувача
PUT /api/users/:id
Authorization: Bearer <token>
{
  "email": "updated@example.com",
  "role": "employee"
}

# Деактивація користувача
PATCH /api/users/:id/deactivate
Authorization: Bearer <token>

# Видалення користувача
DELETE /api/users/:id
Authorization: Bearer <token>
```

### Customers

```bash
# Отримання списку клієнтів
GET /api/customers
Authorization: Bearer <token>

# Створення клієнта
POST /api/customers
Authorization: Bearer <token>
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  }
}

# Оновлення клієнта
PUT /api/customers/:id
Authorization: Bearer <token>
{
  "firstName": "Jane",
  "email": "jane@example.com"
}
```

### Services

```bash
# Отримання списку сервісів
GET /api/services

# Створення сервісу
POST /api/services
Authorization: Bearer <token>
{
  "title": "Haircut",
  "description": "Professional haircut",
  "price": 25.00,
  "durationMinutes": 30
}
```

### Bookings

```bash
# Створення бронювання
POST /api/bookings
Authorization: Bearer <token>
{
  "resourceId": "<service_id>",
  "startAt": "2023-12-25T10:00:00Z",
  "endAt": "2023-12-25T11:00:00Z"
}

# Отримання бронювань користувача
GET /api/bookings
Authorization: Bearer <token>
```

### Schedule

```bash
# Створення розкладу
POST /api/schedule
Authorization: Bearer <token>
{
  "title": "Meeting",
  "description": "Team meeting",
  "startAt": "2023-12-25T09:00:00Z",
  "endAt": "2023-12-25T10:00:00Z",
  "location": "Conference Room A"
}
```

### Notifications

```bash
# Створення повідомлення
POST /api/notifications
Authorization: Bearer <token>
{
  "title": "New Booking",
  "message": "You have a new booking",
  "type": "info"
}

# Отримання непрочитаних повідомлень
GET /api/notifications/unread
Authorization: Bearer <token>
```

### Analytics

```bash
# Отримання статистики дешборду
GET /api/analytics/dashboard
Authorization: Bearer <token>
```

## GraphQL запити

### Auth

```graphql
# Реєстрація
mutation Register($input: RegisterInput!) {
  register(input: $input) {
    token
  }
}

# Логін
mutation Login($input: LoginInput!) {
  login(input: $input) {
    token
  }
}
```

### Users

```graphql
# Отримання списку користувачів
query GetUsers {
  users {
    id
    email
    role
    isActive
  }
}

# Створення користувача
mutation CreateUser($input: CreateUserInput!) {
  createUser(input: $input) {
    id
    email
    role
  }
}

# Оновлення користувача
mutation UpdateUser($id: ID!, $input: UpdateUserInput!) {
  updateUser(id: $id, input: $input) {
    id
    email
    role
  }
}
```

### Customers

```graphql
# Отримання клієнтів
query GetCustomers {
  customers {
    id
    firstName
    lastName
    email
    phone
  }
}

# Створення клієнта
mutation CreateCustomer($input: CreateCustomerInput!) {
  createCustomer(input: $input) {
    id
    firstName
    lastName
    email
  }
}
```

### Services

```graphql
# Отримання сервісів
query GetServices {
  services {
    id
    title
    description
    price
  }
}
```

### Bookings

```graphql
# Створення бронювання
mutation CreateBooking($input: CreateBookingInput!) {
  createBooking(input: $input) {
    id
    startAt
    endAt
    status
  }
}
```

### Analytics

```graphql
# Отримання статистики бронювань
query GetBookingStats {
  bookingStats {
    totalBookings
    totalConfirmed
    totalPending
    totalCancelled
  }
}
```
