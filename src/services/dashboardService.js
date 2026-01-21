import api from "../api/axios"

// GET Dashboard numbers
export const getDashboardStats = async () => {
  const response = await api.get("/dashboard/summary")
  return response.data
}
