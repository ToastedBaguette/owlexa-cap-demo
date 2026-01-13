import apiClient from "@/app/services/apiClient";
import { getTokenSession } from "@/lib/utils";

const baseURL = process.env.NEXT_PUBLIC_HEALTH_SERVICE_URL!;

class healthService {
  async fetchMonthlyHealth(page: number, groupId: number | null) {
    try {
      let headersOption: any = {
        Authorization: `Bearer ${await getTokenSession()}`,
      };

      if (groupId) {
        headersOption["x-member-group-id"] = groupId;
      }

      return await apiClient.get(`${baseURL}/insight?page=${page}&perPage=10`, {
        headers: headersOption,
      });
    } catch (error) {
      console.log(error);
    }
  }
}

export default new healthService();
