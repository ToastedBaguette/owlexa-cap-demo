import apiClient from "@/app/services/apiClient";
import { getTokenSession } from "@/lib/utils";

const baseURL = process.env.NEXT_PUBLIC_SERVICE_URL!;
const baseSDURL = process.env.NEXT_PUBLIC_SD_SERVICE_URL!;

export interface Meta {
  page: number
  perPage: number
  total: number
  totalPage: number
}

class queryService {
  async fetchSiblingCompany() {
    try {
      return await apiClient.get(`${baseURL}/dashboard/siblings`, {
        headers: {
          Authorization: `Bearer ${await getTokenSession()}`,
        },
      });
    } catch (error) {
      console.log(error);
    }
  }

  async fetchAvailableMonth() {
    try {
      return await apiClient.get<{ data: string[] }>(`${baseURL}/member/month-list`, {
        headers: {
          Authorization: `Bearer ${await getTokenSession()}`,
        },
      });
    } catch (error) {
      console.log(error);
    }
  }

  async fetchCareCategoryList(groupId?: number | null) {
    try {
      let headersOption: any = {
        Authorization: `Bearer ${await getTokenSession()}`,
      };

      if (groupId) {
        headersOption["x-member-group-id"] = groupId;
      }
      return await apiClient.get(`${baseURL}/claim/care-category-list`, {
        headers: headersOption,
      });
    } catch (error) {
      console.log(error);
    }
  }

  async fetchSDSubscription() {
    try {
      return await apiClient.get(`${baseURL}/subscription/sd`, {
        headers: {
          Authorization: `Bearer ${await getTokenSession()}`,
        },
      });
    } catch (error) {
      console.log(error);
    }
  }

  async FetchDataByMetric(
    page: string,
    widget: string,
    parameter?: string,
    parent?: boolean | null,
    groupId?: number | null,
  ) {
    try {
      let headersOption: any = {
        Authorization: `Bearer ${await getTokenSession()}`,
      };

      if (groupId) {
        headersOption["x-member-group-id"] = groupId;
      }
      return await apiClient.get(
        `${baseURL}/${page}/${widget}${parameter !== undefined ? "?" + parameter : ""}`,
        {
          headers: headersOption,
        },
      );
    } catch (error) {
      console.log(error);
    }
  }

  async fetchDiagnosisDistribution(
    token: string,
    type: "gender" | "type",
    params: string = "",
    groupId: number,
  ) {
    try {
      return await apiClient.get<{ data: DiagnosisDistribution[] }>(
        `${baseURL}/diagnosis/distribution-${type}?${params}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "x-member-group-id": groupId,
          },
        },
      );
    } catch (error) {
      console.log(error);
    }
  }

  async fetchDiagnosisClaim(
    token: string,
    params: string = "",
    groupId: number,
  ) {
    try {
      return await apiClient.get(
        `${baseURL}/diagnosis/claim-expenses?${params}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "x-member-group-id": groupId,
          },
        },
      );
    } catch (error) {
      console.log(error);
    }
  }

  async fetchSuspiciousLog(token: string, params: string, groupId: number) {
    try {
      return await apiClient.get<{ data: SuspiciousItem[], meta: Meta }>(`${baseSDURL}/logs${params}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "x-member-group-id": groupId,
        },
      });
    } catch (error) {
      console.log(error);
    }
  }

  async fetchSuspiciousEliminatedYTD(token: string, groupId: number) {
    try {
      return await apiClient.get(
        `${baseSDURL}/suspicious-activity/eliminated-ytd`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "x-member-group-id": groupId,
          },
        },
      );
    } catch (error) {
      console.log(error);
    }
  }

  async fetchSuspiciousEliminatedMonthly(token: string, groupId: number) {
    try {
      return await apiClient.get(
        `${baseSDURL}/suspicious-activity/eliminated-monthly`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "x-member-group-id": groupId,
          },
        },
      );
    } catch (error) {
      console.log(error);
    }
  }

  async fetchSuspiciousTransactionType(token: string, groupId: number) {
    try {
      return await apiClient.get(
        `${baseSDURL}/suspicious-activity/transaction-by-type`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "x-member-group-id": groupId,
          },
        },
      );
    } catch (error) {
      console.log(error);
    }
  }

  async fetchSuspiciousTopProviders(token: string, groupId: number) {
    try {
      return await apiClient.get<{ data: ProviderItem[] }>(
        `${baseSDURL}/suspicious-activity/top-ten-providers`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "x-member-group-id": groupId,
          },
        },
      );
    } catch (error) {
      console.log(error);
    }
  }

  async fetchSuspiciousTopDiagnosis(token: string, groupId: number) {
    try {
      return await apiClient.get(
        `${baseSDURL}/suspicious-activity/top-ten-diagnosis`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "x-member-group-id": groupId,
          },
        },
      );
    } catch (error) {
      console.log(error);
    }
  }

  async fetchAskQuestionPolis(
    token: string,
    question: string,
    groupId: number,
  ) {
    try {
      return await apiClient.post<{
        data: {
          answer: string;
        };
      }>(
        `${baseURL}/policy/qna`,
        {
          question: question,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "x-member-group-id": groupId,
          },
        },
      );
    } catch (error) {
      console.log(error);
    }
  }
}

type DiagnosisDistribution = {
  member_type: string
  Others: number
} & Record<string, number>

export interface SuspiciousItem {
  caseId: string
  dateOfClaim: string
  memberName: string
  memberType: string
  memberAge: number
  memberGender: string
  memberCardNumber: string
  diagnosis: string
  provider: string
  totalClaimCharge: number
  totalClaimChargeApproved: number
}

export interface ProviderItem {
  provider_name: string
  total_suspicious_claim_amount: number
}




export default new queryService();
