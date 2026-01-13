import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { configs } from "@/app/configs";
import { getSession } from "next-auth/react";
import { sort } from "fast-sort";
import _ from "lodash";
import { jwtDecode } from "jwt-decode";
import dayjs from "dayjs";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function nFormatter(num: number, digits: number) {
  const lookup = [
    { value: 1, symbol: "" },
    { value: 1e3, symbol: "k" },
    { value: 1e6, symbol: "M" },
    { value: 1e9, symbol: "B" },
  ];
  const rx = /\.0+$|(\.[0-9]*[1-9])0+$/;
  let item = lookup
    .slice()
    .reverse()
    .find(function (item) {
      return num >= item.value;
    });
  return item
    ? (num / item.value).toFixed(digits).replace(rx, "$1") + item.symbol
    : "0";
}

export function fetchLabelValue(property: keyof typeof configs["options"], value: string) {
  const temp = configs.options[property].find((item) => {
    return item.value === value;
  });
  return temp?.label || "";
}

function claimResponse(data: any) {
  return {
    labels: data.data.data.labels,
    datasets: [
      {
        type: "line" as const,
        lineTension: 0.3,
        label: "Fully Rejected (%)",
        backgroundColor: "#8D93AB",
        borderColor: "#8D93AB",
        borderWidth: 2,
        fill: false,
        data: data.data.data.fullyRejected,
      },
      {
        type: "line" as const,
        lineTension: 0.3,
        label: "Partial Rejected (%)",
        backgroundColor: "#12b2ac",
        borderColor: "#12b2ac",
        borderWidth: 2,
        fill: false,
        data: data.data.data.partialRejected,
      },
      {
        type: "bar" as const,
        label: "Total (Rp. mio)",
        backgroundColor: "#5697f5",
        data: data.data.data.total,
        borderColor: "white",
        borderWidth: 0,
      },
    ],
  };
}

function claimExpense(data: any) {
  return {
    labels: data.data.data.labels,
    datasets: [
      {
        type: "line" as const,
        lineTension: 0.3,
        label: "Submitted (%)",
        backgroundColor: "#8D93AB",
        borderColor: "#8D93AB",
        borderWidth: 2,
        fill: false,
        data: data.data.data.submitted,
      },
      {
        type: "line" as const,
        lineTension: 0.3,
        label: "Approved (%)",
        backgroundColor: "#12b2ac",
        borderColor: "#12b2ac",
        borderWidth: 2,
        fill: false,
        data: data.data.data.approved,
      },
      {
        type: "bar" as const,
        label: "Ratio (%)",
        backgroundColor: "#5697f5",
        data: data.data.data.ratio,
        borderColor: "white",
        borderWidth: 0,
      },
    ],
  };
}

function payoutOrClaim(data: any) {
  return {
    labels: data.data.data.labels,
    datasets: [
      {
        type: "bar" as const,
        label: "Average Claim Payout (Rp mio)",
        backgroundColor: "#5697f5",
        data: data.data.data.claimOutRatio,
        borderColor: "white",
        borderWidth: 0,
      },
    ],
  };
}

function topUpClaim(data: any) {
  const forCastData = data.data.data.forecast;
  forCastData[data.data.data.claim.length - 1] =
    data.data.data.claim[data.data.data.claim.length - 1];

  return {
    labels: [...data.data.data.labels],
    datasets: [
      {
        type: "line" as const,
        lineTension: 0.1,
        label: "Claim (Rp mio)",
        backgroundColor: "#5697f5",
        borderColor: "#5697f5",
        borderWidth: 2,
        fill: false,
        data: data.data.data.claim,
      },
      {
        type: "line" as const,
        lineTension: 0.1,
        label: "Forecast (Rp mio)",
        backgroundColor: "#E7272D",
        borderColor: "#E7272D",
        borderDash: [5, 5],
        borderWidth: 2,
        radius: 0,
        fill: false,
        data: forCastData,
      },
      {
        type: "bar" as const,
        label: "Top Up (Rp mio)",
        backgroundColor: "#8D93AB",
        data: data.data.data.topUp,
        borderColor: "white",
        borderWidth: 0,
      },
    ],
  };
}

function diagnosis(data: any) {
  return data.data.data.slice(0, 10);
}

function providerLocation(data: any) {
  return data.data.data.map((provider: any) => {
    return {
      name: provider.providerName,
      latlong: [
        parseFloat(provider.providerLatitude),
        parseFloat(provider.providerLongitude),
      ],
      totalClaim: provider.totalClaim,
      totalVisitor: provider.totalVisitor,
      status: "blue",
    };
  });
}

function balanceStatus(data: any) {
  return [
    {
      id: "Claim Usage",
      label: "Claim Usage",
      value: data.data.data.data[0]?.value,
    },
    {
      id: "Remaining Balance",
      label: "Remaining Balance",
      value: data.data.data.data[1]?.value,
    },
  ];
}
function trendlines(data: any) {
  return {
    lineData: [
      {
        id: "claim",
        data: data.data.data,
      },
    ],
  };
}

function topUpMonthly(data: any) {
  return sort(data.data.data).asc((u) => u.date);
}

function dailyClaim(data: any) {
  const structure: any = {
    labels: data.data.data.labels,
    datasets: [],
  };

  data.data.data.datasets.map((item: any, index: number) => {
    structure.datasets.push({
      type: "line" as const,
      lineTension: 0.3,
      label: item.label,
      backgroundColor: configs.charColor[index],
      borderColor: configs.charColor[index],
      borderWidth: 2,
      fill: false,
      data: item.claim,
    });

    const forecast = [...item.forecast];
    forecast[item.claim.length - 1] = item.claim[item.claim.length - 1];

    structure.datasets.push({
      type: "line" as const,
      lineTension: 0.3,
      label: `${item.label} Forecast`,
      backgroundColor: configs.charColor[index],
      borderColor: configs.charColor[index],
      borderWidth: 2,
      fill: false,
      data: forecast,
      borderDash: [5, 5],
    });
  });

  return structure;
}

export function transformData(type: string, data: any) {
  switch (type) {
    case "claim-response":
      return claimResponse(data);
    case "claim-expense":
      return claimExpense(data);
    case "payout-or-claim":
      return payoutOrClaim(data);
    case "top-up-claim":
      return topUpClaim(data);
    case "top-diagnosis":
      return diagnosis(data);
    case "locations":
      return providerLocation(data);
    case "trendline":
      return trendlines(data);
    case "deposit-on-use":
      return balanceStatus(data);
    case "top-up":
      return topUpMonthly(data);
    case "daily-claim":
      return dailyClaim(data);
    default:
      return data.data.data;
  }
}

export function getMaxTableRow(property: string, array: any) {
  return Math.max.apply(
    null,
    array.map(function (o) {
      return o.hasOwnProperty(property) && o[property]?.length;
    }),
  );
}

export const getTokenSession = async (): Promise<string> => {
  const token = await getSession();
  return token?.access_token;
};

export const checkMemberGroup = async () => {
  const token = await getSession();
  const decode = jwtDecode(token?.access_token);
  const groupId = Object.keys(decode.org_attributes)[0];
  const attributes = decode.org_attributes[groupId].attributes;
  return attributes.is_member_group[0];
};

export const getMemberGroupId = async () => {
  const token = await getSession();
  const decode = jwtDecode(token?.access_token);
  const groupId = Object.keys(decode.org_attributes)[0];
  const attributes = decode.org_attributes[groupId].attributes;
  return attributes.member_group_id[0];
};

export const checkParent = async () => {
  const token = await getSession();
  const decode = jwtDecode(token?.access_token);
  const groupId = Object.keys(decode.org_attributes)[0];
  const attributes = decode.org_attributes[groupId].attributes;
  return attributes.is_parent_org[0];
};

export const getDynamicUniqueKeys = (data: any) => {
  let keys: any[] = [];
  data?.data.data.map((obj: any) => {
    Object.keys(obj).map((item) => {
      if (item !== "company") keys.push(item);
    });
  });

  return _.uniq(keys);
};

export const getSafeJSON = (key: string, fallback: string | null = null) => {
  try {
    const value = sessionStorage.getItem(key);
    return value ? value : fallback;
  } catch (error) {
    return fallback;
  }
};

export function sortObject(obj: Record<string, number>) {
  const sorted = Object.entries(obj).sort((a, b) => b[1] - a[1])

  const tmpObj: Record<string, number> = {}
  for (const item of sorted) {
    tmpObj[item[0]] = item[1]
  }
  return tmpObj
}

export function maskName(value: string, length: number = 3) {
  const frontUnmask = value.slice(0, length)
  if (value.length < length * 2 + length) {
    return `${frontUnmask}${Array(value.length - length)
      .fill(0)
      .map(() => '*')
      .join('')}`
  }
  const backUnmask = value.slice(value.length - 1, value.length)
  return `${frontUnmask}${Array(4)
    .fill(0)
    .map(() => '*')
    .join('')}${backUnmask}`
}