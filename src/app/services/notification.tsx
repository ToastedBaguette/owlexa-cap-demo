import { getTokenSession } from "@/lib/utils";
import axios from "axios";

const baseURL = process.env.NEXT_PUBLIC_SERVICE_URL!;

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

class notificationService {
    async fetchNotification() {
        try {
            return await api.get(`/dashboard/notifications`);
        } catch (error) {
            console.log(error);
        }
    }

    async latestUpdate() {
        const req = await api.get<{
            message: string
            data: {
                company: string
                lastDataUpdate: string
            }[]
        }>("/dashboard/last-data-update")
        return req.data
    }
}

export default new notificationService();