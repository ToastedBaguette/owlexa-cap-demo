import {
  checkMemberGroup,
  checkParent,
  getMemberGroupId,
  getTokenSession,
} from "@/lib/utils";
import axios from "axios";

const baseURL = process.env.NEXT_PUBLIC_SUBSCRIPTION_SERVICE_URL!;

const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
})

api.interceptors.request.use(
  async (config) => {
    const token = await getTokenSession()

    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`
      config.headers["x-token-source"] = "cap"
    }

    return config
  }
)

interface Subscription {
  plan: string
  start_date: string
  end_date: string
  usage: {
    currency: string
    total_amount: number
  }
}

class subscriptionService {
  async fetchSubscription(id?: string) {
    try {
      const headersOption: Record<string, string> = {};

      if (await checkParent()) {
        if (await checkMemberGroup()) {
          headersOption["x-member-group-id"] = id
            ? id
            : await getMemberGroupId();
        }
      }

      return await api.get<{ data: Subscription }>(`/subscription`, {
        headers: headersOption,
      });
    } catch (error) {
      console.log(error);
    }
  }
}

export default new subscriptionService();
