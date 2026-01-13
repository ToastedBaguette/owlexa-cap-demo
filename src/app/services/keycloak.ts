import apiClient from "@/app/services/apiClient";
import { getTokenSession } from "@/lib/utils";

class keycloakService {
  async logout() {
    try {
      return await apiClient.post(
        `https://auth.mta.tech/realms/owlexa-cap/protocol/openid-connect/token/logout?redirect_uri${await getTokenSession()}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${await getTokenSession()}`,
          },
        },
      );
    } catch (error) {
      console.log(error);
    }
  }

  async getSDServiceToken(clientId: string, client_secret: string) {
    try {
      return await apiClient.post(
        `https://auth.mta.tech/realms/owlexa-sd/protocol/openid-connect/token`,
        {
          client_id: clientId,
          grant_type: "client_credentials",
          client_secret: client_secret,
          scope: "openid",
        },
        {
          headers: {
            "Content-Type": `application/x-www-form-urlencoded`,
          },
        },
      );
    } catch (error) {
      console.log(error);
    }
  }

  async refreshToken(token: string) {
    try {
      return await apiClient.post(
        process.env.REFRESH_TOKEN_URL!,
        {
          client_id: process.env.AUTH_KEYCLOAK_ID,
          client_secret: process.env.AUTH_KEYCLOAK_SECRET,
          grant_type: "refresh_token",
          refresh_token: token,
        },
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        },
      );
    } catch (error) {
      console.log(error);
    }
  }
}

export default new keycloakService();
