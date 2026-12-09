import axiosInstance from "./axiosInstance";

const appointmentService = {
  async getAllAppointments(params = {}) {
    const response = await axiosInstance.get("/appointments", {
      params
    });

    return response.data;
  },

  async getAppointmentById(id) {
    const response = await axiosInstance.get(
      `/appointments/${id}`
    );

    return response.data;
  },

  async createAppointment(appointmentData) {
    const response = await axiosInstance.post(
      "/appointments",
      appointmentData
    );

    return response.data;
  },

  async updateAppointment(id, appointmentData) {
    const response = await axiosInstance.put(
      `/appointments/${id}`,
      appointmentData
    );

    return response.data;
  },

  async updateAppointmentStatus(id, status) {
    const response = await axiosInstance.patch(
      `/appointments/${id}/status`,
      { status }
    );

    return response.data;
  },

  async deleteAppointment(id) {
    const response = await axiosInstance.delete(
      `/appointments/${id}`
    );

    return response.data;
  }
};

export default appointmentService;