import axiosInstance from "./axiosInstance";

const clientService = {
  async getAllClients(params = {}) {
    const response = await axiosInstance.get("/clients", {
      params
    });

    return response.data;
  },

  async getClientById(id) {
    const response = await axiosInstance.get(`/clients/${id}`);

    return response.data;
  },

  async createClient(clientData) {
    const response = await axiosInstance.post(
      "/clients",
      clientData
    );

    return response.data;
  },

  async updateClient(id, clientData) {
    const response = await axiosInstance.put(
      `/clients/${id}`,
      clientData
    );

    return response.data;
  },

  async deleteClient(id) {
    const response = await axiosInstance.delete(
      `/clients/${id}`
    );

    return response.data;
  }
};

export default clientService;