import { gql } from "graphql-tag";

export const typeDefs = gql`
  scalar Date
  scalar JSON

  type User {
    id: ID!
    email: String!
    role: String!
    isActive: Boolean!
    customer: Customer # The customer profile associated with this user
    bookings: [Booking] # All bookings made by this user
    notifications: [Notification] # All notifications for this user
    schedules: [Schedule] # All schedules for this user
    createdAt: Date!
    updatedAt: Date!
  }

  type Customer {
    id: ID!
    firstName: String!
    lastName: String!
    email: String!
    phone: String
    address: Address
    dateOfBirth: Date
    isActive: Boolean!
    user: User # The user account associated with this customer
    createdAt: Date!
    updatedAt: Date!
  }

  type Address {
    street: String
    city: String
    state: String
    zipCode: String
    country: String
  }

  type Service {
    id: ID!
    title: String!
    description: String
    price: Float
    durationMinutes: Int
    isActive: Boolean!
    assignedStaff: [User]
    bookings: [Booking] # All bookings for this service
    createdAt: Date!
    updatedAt: Date!
  }

  type Booking {
    id: ID!
    userId: ID!
    user: User
    resourceId: ID!
    resource: Service # Assuming resourceId refers to a Service
    startAt: Date!
    endAt: Date!
    status: String!
    customerName: String
    customerEmail: String
    customerPhone: String
    notes: String
    createdAt: Date!
    updatedAt: Date!
  }

  type Notification {
    id: ID!
    userId: ID!
    user: User
    title: String!
    message: String!
    type: String!
    read: Boolean!
    data: JSON
    createdAt: Date!
    updatedAt: Date!
  }

  type Schedule {
    id: ID!
    userId: ID!
    user: User
    title: String!
    description: String
    startAt: Date!
    endAt: Date!
    location: String
    attendees: [User]
    recurring: Boolean
    recurrenceRule: String
    status: String
    createdAt: Date!
    updatedAt: Date!
  }

  type BookingStats {
    totalBookings: Int!
    totalConfirmed: Int!
    totalPending: Int!
    totalCancelled: Int!
  }

  type UserStats {
    totalUsers: Int!
    activeUsers: Int!
    adminUsers: Int!
    managerUsers: Int!
    employeeUsers: Int!
  }

  type ServiceStats {
    totalServices: Int!
    activeServices: Int!
  }

  type RevenueStats {
    totalRevenue: Float!
    bookingsCount: Int!
    averageRevenue: Float!
  }

  type BookingTrend {
    date: String!
    count: Int!
    confirmed: Int!
    pending: Int!
    cancelled: Int!
  }

  type TopService {
    serviceId: ID!
    serviceName: String!
    bookingCount: Int!
  }

  type AuthPayload {
    token: String!
  }

  input RegisterInput {
    email: String!
    password: String!
  }

  input LoginInput {
    email: String!
    password: String!
  }

  input CreateUserInput {
    email: String!
    password: String!
    role: String!
  }

  input UpdateUserInput {
    email: String
    password: String
    role: String
    isActive: Boolean
  }

  input CreateCustomerInput {
    firstName: String!
    lastName: String!
    email: String!
    phone: String
    address: AddressInput
    dateOfBirth: Date
  }

  input UpdateCustomerInput {
    firstName: String
    lastName: String
    email: String
    phone: String
    address: AddressInput
    dateOfBirth: Date
    isActive: Boolean
  }

  input AddressInput {
    street: String
    city: String
    state: String
    zipCode: String
    country: String
  }

  input CreateServiceInput {
    title: String!
    description: String
    price: Float
    durationMinutes: Int
    assignedStaff: [ID]
  }

  input UpdateServiceInput {
    title: String
    description: String
    price: Float
    durationMinutes: Int
    assignedStaff: [ID]
    isActive: Boolean
  }

  input CreateBookingInput {
    resourceId: ID!
    startAt: Date!
    endAt: Date!
    customerName: String
    customerEmail: String
    customerPhone: String
    notes: String
  }

  input UpdateBookingInput {
    resourceId: ID
    startAt: Date
    endAt: Date
    status: String
    customerName: String
    customerEmail: String
    customerPhone: String
    notes: String
  }

  input CreateNotificationInput {
    title: String!
    message: String!
    type: String!
    data: JSON
  }

  input CreateScheduleInput {
    title: String!
    description: String
    startAt: Date!
    endAt: Date!
    location: String
    attendees: [ID]
    recurring: Boolean
    recurrenceRule: String
  }

  input UpdateScheduleInput {
    title: String
    description: String
    startAt: Date
    endAt: Date
    location: String
    attendees: [ID]
    recurring: Boolean
    recurrenceRule: String
    status: String
  }

  type Query {
    # Auth
    me: User!

    # Users
    users: [User!]!
    user(id: ID!): User

    # Customers
    customers(onlyActive: Boolean): [Customer!]!
    customer(id: ID!): Customer

    # Services
    services(onlyActive: Boolean): [Service!]!
    service(id: ID!): Service

    # Bookings
    bookings: [Booking!]!
    booking(id: ID!): Booking

    # Notifications
    notifications: [Notification!]!
    unreadNotifications: [Notification!]!

    # Schedule
    schedules: [Schedule!]!
    schedule(id: ID!): Schedule
    schedulesByDateRange(startDate: Date!, endDate: Date!): [Schedule!]!

    # Analytics
    bookingStats(startDate: Date, endDate: Date): BookingStats!
    userStats: UserStats!
    serviceStats: ServiceStats!
    revenueStats(startDate: Date, endDate: Date): RevenueStats!
    bookingTrends(startDate: Date!, endDate: Date!): [BookingTrend!]!
    topServices(startDate: Date, endDate: Date, limit: Int): [TopService!]!

    # Chat
    messages: [Message!]!
  }

  type Mutation {
    # Auth
    register(input: RegisterInput!): AuthPayload!
    login(input: LoginInput!): AuthPayload!

    # Users
    createUser(input: CreateUserInput!): User!
    updateUser(id: ID!, input: UpdateUserInput!): User!
    deactivateUser(id: ID!): User

    # Customers
    createCustomer(input: CreateCustomerInput!): Customer!
    updateCustomer(id: ID!, input: UpdateCustomerInput!): Customer!
    deactivateCustomer(id: ID!): Customer!
    deleteCustomer(id: ID!): Customer!

    # Services
    createService(input: CreateServiceInput!): Service!
    updateService(id: ID!, input: UpdateServiceInput!): Service!
    deactivateService(id: ID!): Service!
    deleteService(id: ID!): Service!

    # Bookings
    createBooking(input: CreateBookingInput!): Booking!
    updateBooking(id: ID!, input: UpdateBookingInput!): Booking!
    deleteBooking(id: ID!): Boolean!

    # Notifications
    createNotification(input: CreateNotificationInput!): Notification!
    markNotificationAsRead(id: ID!): Notification!
    markAllNotificationsAsRead: Boolean!
    deleteNotification(id: ID!): Notification!

    # Schedule
    createSchedule(input: CreateScheduleInput!): Schedule!
    updateSchedule(id: ID!, input: UpdateScheduleInput!): Schedule!
    deleteSchedule(id: ID!): Schedule!
    updateScheduleStatus(id: ID!, status: String!): Schedule!
    updateBookingStatus(id: ID!, status: String!): Booking!

    # Chat
    sendMessage(text: String!): Message!
  }

  type Subscription {
    bookingStatusChanged: Booking!
    newNotification: Notification!
    scheduleUpdated: Schedule!
    bookingCreated: Booking!
    bookingUpdated: Booking!
    bookingDeleted: ID!
    notificationCreated: Notification!
    scheduleCreated: Schedule!
    scheduleDeleted: ID!
    
    # Chat
    messageSent: Message!
  }

  type Message {
    id: ID!
    senderId: ID!
    senderName: String!
    text: String!
    createdAt: Date!
  }
`;
