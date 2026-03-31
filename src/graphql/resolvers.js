import {
  getBookingStats as getBookingStatsService,
  getBookingTrends as getBookingTrendsService,
  getRevenueStats as getRevenueStatsService,
  getServiceStats as getServiceStatsService,
  getTopServices as getTopServicesService,
  getUserStats as getUserStatsService,
} from "../modules/analytics/analytics.service.js";
import {
  loginUser as loginUserService,
  registerUser as registerUserService,
} from "../modules/auth/auth.service.js";
import { BookingsService } from "../modules/bookings/bookings.service.js";
import {
  deleteNotification as deleteNotificationService,
  getNotifications as getNotificationsService,
  getUnreadNotifications as getUnreadNotificationsService,
  markAllAsRead as markAllAsReadService,
  markAsRead as markAsReadService,
} from "../modules/notifications/notifications.service.js";
import {
  createSchedule as createScheduleService,
  deleteSchedule as deleteScheduleService,
  getScheduleById as getScheduleByIdService,
  getSchedulesByDateRange as getSchedulesByDateRangeService,
  getSchedules as getSchedulesService,
  updateSchedule as updateScheduleService,
  updateScheduleStatus as updateScheduleStatusService,
} from "../modules/schedule/schedule.service.js";
import {
  createService as createServiceService,
  deactivateService as deactivateServiceService,
  getServiceById as getServiceByIdService,
  getServices as getServicesService,
  updateService as updateServiceService,
} from "../modules/services/services.service.js";
import {
  createUser as createUserService,
  deactivateUser as deactivateUserService,
  getUserById as getUserByIdService,
  getUsers as getUsersService,
  updateUser as updateUserService,
} from "../modules/users/users.service.js";
import {
  getMessages as getMessagesService,
  sendMessage as sendMessageService,
} from "../modules/chat/chat.service.js";

// Додамо імпорт функцій для клієнтів
import {
  createCustomer as createCustomerService,
  deactivateCustomer as deactivateCustomerService,
  deleteCustomer as deleteCustomerService,
  getCustomerById as getCustomerByIdService,
  getCustomers as getCustomersService,
  updateCustomer as updateCustomerService,
} from "../modules/customers/customers.service.js";

const bookingsService = new BookingsService();

export const resolvers = {
  Query: {
    // Auth
    me: (parent, args, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return context.user;
    },

    // Users
    users: async (parent, args, context) => {
      if (!context.user || context.user.role !== "admin") {
        throw new Error("Admin access required");
      }
      return getUsersService();
    },
    user: async (parent, { id }, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      if (context.user.role !== "admin" && context.user.id.toString() !== id) {
        throw new Error("Access denied");
      }
      return await getUserByIdService(id);
    },

    // Customers
    customers: async (parent, { onlyActive }, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return getCustomersService(onlyActive);
    },
    customer: async (parent, { id }, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return getCustomerByIdService(id);
    },

    // Services
    services: async (parent, { onlyActive }, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return getServicesService(onlyActive);
    },
    service: async (parent, { id }, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return getServiceByIdService(id);
    },

    // Bookings
    bookings: async (parent, args, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return bookingsService.getAll(context.user.id);
    },
    booking: async (parent, { id }, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return bookingsService.getById(id, context.user.id);
    },

    // Notifications
    notifications: async (parent, args, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return getNotificationsService(context.user.id);
    },
    unreadNotifications: async (parent, args, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return getUnreadNotificationsService(context.user.id);
    },

    // Schedule
    schedules: async (parent, args, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return getSchedulesService(context.user.id);
    },
    schedule: async (parent, { id }, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return getScheduleByIdService(id, context.user.id);
    },
    schedulesByDateRange: async (parent, { startDate, endDate }, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return getSchedulesByDateRangeService(
        context.user.id,
        new Date(startDate),
        new Date(endDate)
      );
    },

    // Analytics
    bookingStats: async (parent, { startDate, endDate }, context) => {
      if (!context.user || context.user.role !== "admin") {
        throw new Error("Admin access required");
      }
      return getBookingStatsService(null, startDate, endDate);
    },
    userStats: async (parent, args, context) => {
      if (!context.user || context.user.role !== "admin") {
        throw new Error("Admin access required");
      }
      return getUserStatsService();
    },
    serviceStats: async (parent, args, context) => {
      if (!context.user || context.user.role !== "admin") {
        throw new Error("Admin access required");
      }
      return getServiceStatsService();
    },
    revenueStats: async (parent, { startDate, endDate }, context) => {
      if (!context.user || context.user.role !== "admin") {
        throw new Error("Admin access required");
      }
      return getRevenueStatsService(startDate, endDate);
    },
    bookingTrends: async (parent, { startDate, endDate }, context) => {
      if (!context.user || context.user.role !== "admin") {
        throw new Error("Admin access required");
      }
      return getBookingTrendsService(new Date(startDate), new Date(endDate));
    },
    topServices: async (parent, { startDate, endDate, limit }, context) => {
      if (!context.user || context.user.role !== "admin") {
        throw new Error("Admin access required");
      }
      return getTopServicesService(startDate, endDate, limit);
    },
    messages: async (parent, args, context) => {
      if (!context.user) throw new Error("Authentication required");
      const msgs = await getMessagesService();
      return msgs.reverse();
    },
  },

  Mutation: {
    // Auth
    register: async (parent, { input }, context) => {
      return registerUserService(input);
    },
    login: async (parent, { input }, context) => {
      return loginUserService(input);
    },

    // Users
    createUser: async (parent, { input }, context) => {
      if (!context.user || context.user.role !== "admin") {
        throw new Error("Admin access required");
      }
      return createUserService(input);
    },
    updateUser: async (parent, { id, input }, context) => {
      if (!context.user || context.user.role !== "admin") {
        throw new Error("Admin access required");
      }
      return updateUserService(id, input);
    },
    deactivateUser: async (parent, { id }, context) => {
      if (!context.user || context.user.role !== "admin") {
        throw new Error("Admin access required");
      }
      return deactivateUserService(id);
    },

    // Services
    createService: async (parent, { input }, context) => {
      if (
        !context.user ||
        (context.user.role !== "admin" && context.user.role !== "manager")
      ) {
        throw new Error("Admin or manager access required");
      }
      return createServiceService(input);
    },
    updateService: async (parent, { id, input }, context) => {
      if (
        !context.user ||
        (context.user.role !== "admin" && context.user.role !== "manager")
      ) {
        throw new Error("Admin or manager access required");
      }
      return updateServiceService(id, input);
    },
    deactivateService: async (parent, { id }, context) => {
      if (
        !context.user ||
        (context.user.role !== "admin" && context.user.role !== "manager")
      ) {
        throw new Error("Admin or manager access required");
      }
      return deactivateServiceService(id);
    },
    deleteService: async (parent, { id }, context) => {
      if (
        !context.user ||
        (context.user.role !== "admin" && context.user.role !== "manager")
      ) {
        throw new Error("Admin or manager access required");
      }
      return deleteServiceService(id);
    },

    // Customers
    createCustomer: async (parent, { input }, context) => {
      if (
        !context.user ||
        (context.user.role !== "admin" && context.user.role !== "manager")
      ) {
        throw new Error("Admin or manager access required");
      }
      return createCustomerService(input);
    },
    updateCustomer: async (parent, { id, input }, context) => {
      if (
        !context.user ||
        (context.user.role !== "admin" && context.user.role !== "manager")
      ) {
        throw new Error("Admin or manager access required");
      }
      return updateCustomerService(id, input);
    },
    deactivateCustomer: async (parent, { id }, context) => {
      if (
        !context.user ||
        (context.user.role !== "admin" && context.user.role !== "manager")
      ) {
        throw new Error("Admin or manager access required");
      }
      return deactivateCustomerService(id);
    },
    deleteCustomer: async (parent, { id }, context) => {
      if (
        !context.user ||
        (context.user.role !== "admin" && context.user.role !== "manager")
      ) {
        throw new Error("Admin or manager access required");
      }
      return deleteCustomerService(id);
    },

    // Bookings
    createBooking: async (parent, { input }, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return bookingsService.create({ ...input, userId: context.user.id });
    },
    updateBooking: async (parent, { id, input }, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return bookingsService.update(id, context.user.id, input);
    },
    deleteBooking: async (parent, { id }, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      await bookingsService.delete(id, context.user.id);
      return true;
    },

    // Notifications
    createNotification: async (parent, { input }, context) => {
      if (
        !context.user ||
        (context.user.role !== "admin" && context.user.role !== "manager")
      ) {
        throw new Error("Admin or manager access required");
      }
      return createNotificationService({ ...input, userId: context.user.id });
    },
    markNotificationAsRead: async (parent, { id }, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return markAsReadService(id, context.user.id);
    },
    markAllNotificationsAsRead: async (parent, args, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return markAllAsReadService(context.user.id);
    },
    deleteNotification: async (parent, { id }, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return deleteNotificationService(id, context.user.id);
    },

    // Schedule
    createSchedule: async (parent, { input }, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return createScheduleService({ ...input, userId: context.user.id });
    },
    updateSchedule: async (parent, { id, input }, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return updateScheduleService(id, context.user.id, input);
    },
    deleteSchedule: async (parent, { id }, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return deleteScheduleService(id, context.user.id);
    },
    updateScheduleStatus: async (parent, { id, status }, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return updateScheduleStatusService(id, context.user.id, status);
    },

    updateBookingStatus: async (parent, { id, status }, context) => {
      if (!context.user) {
        throw new Error("Authentication required");
      }
      return bookingsService.update(id, context.user.id, { status });
    },
    sendMessage: async (parent, { text }, context) => {
      if (!context.user) throw new Error("Authentication required");
      const senderName = context.user.email ? context.user.email.split("@")[0] : "Користувач";
      const message = await sendMessageService(context.user.id, senderName, text);
      context.pubsub.publish("MESSAGE_SENT", { messageSent: message });
      return message;
    },
  },

  Subscription: {
    bookingStatusChanged: {
      subscribe: async (parent, args, context) => {
        if (!context.user) {
          throw new Error("Authentication required");
        }
        return context.pubsub.asyncIterator(["BOOKING_STATUS_CHANGED"]);
      },
    },
    newNotification: {
      subscribe: async (parent, args, context) => {
        if (!context.user) {
          throw new Error("Authentication required");
        }
        return context.pubsub.asyncIterator(["NEW_NOTIFICATION"]);
      },
    },
    scheduleUpdated: {
      subscribe: async (parent, args, context) => {
        if (!context.user) {
          throw new Error("Authentication required");
        }
        return context.pubsub.asyncIterator(["SCHEDULE_UPDATED"]);
      },
    },
    bookingCreated: {
      subscribe: async (parent, args, context) => {
        if (!context.user) {
          throw new Error("Authentication required");
        }
        return context.pubsub.asyncIterator(["BOOKING_CREATED"]);
      },
    },
    bookingUpdated: {
      subscribe: async (parent, args, context) => {
        if (!context.user) {
          throw new Error("Authentication required");
        }
        return context.pubsub.asyncIterator(["BOOKING_UPDATED"]);
      },
    },
    bookingDeleted: {
      subscribe: async (parent, args, context) => {
        if (!context.user) {
          throw new Error("Authentication required");
        }
        return context.pubsub.asyncIterator(["BOOKING_DELETED"]);
      },
    },
    notificationCreated: {
      subscribe: async (parent, args, context) => {
        if (!context.user) {
          throw new Error("Authentication required");
        }
        return context.pubsub.asyncIterator(["NOTIFICATION_CREATED"]);
      },
    },
    scheduleCreated: {
      subscribe: async (parent, args, context) => {
        if (!context.user) {
          throw new Error("Authentication required");
        }
        return context.pubsub.asyncIterator(["SCHEDULE_CREATED"]);
      },
    },
    scheduleDeleted: {
      subscribe: async (parent, args, context) => {
        if (!context.user) {
          throw new Error("Authentication required");
        }
        return context.pubsub.asyncIterator(["SCHEDULE_DELETED"]);
      },
    },
    messageSent: {
      subscribe: (parent, args, context) => {
        return context.pubsub.asyncIterator(["MESSAGE_SENT"]);
      },
    },
  },
};
