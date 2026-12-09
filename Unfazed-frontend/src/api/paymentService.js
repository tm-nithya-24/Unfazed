import axiosInstance from "./axiosInstance";

/*
  Backend API contract.

  These endpoints must be implemented in the backend
  before switching the frontend to live payment data.

  Never store card numbers, CVVs, or payment credentials
  in this application.
*/

const paymentService = {
  // Retrieve therapist payment transactions.
  getPayments: async (params = {}) => {
    const response = await axiosInstance.get("/payments", {
      params
    });

    return response.data;
  },

  // Retrieve an individual payment.
  getPaymentById: async (paymentId) => {
    const response = await axiosInstance.get(
      `/payments/${paymentId}`
    );

    return response.data;
  },

  // Create a payment request or payment record.
  createPayment: async (paymentData) => {
    const response = await axiosInstance.post(
      "/payments",
      paymentData
    );

    return response.data;
  },

  // Update payment metadata or status.
  updatePayment: async (paymentId, paymentData) => {
    const response = await axiosInstance.patch(
      `/payments/${paymentId}`,
      paymentData
    );

    return response.data;
  },

  // Retrieve therapist subscription information.
  getSubscription: async () => {
    const response = await axiosInstance.get(
      "/subscriptions/current"
    );

    return response.data;
  },

  // Create a payment gateway checkout session.
  createCheckoutSession: async (planId) => {
    const response = await axiosInstance.post(
      "/subscriptions/checkout",
      { planId }
    );

    return response.data;
  }
};

export default paymentService;