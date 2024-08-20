import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query";
import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import axios, { AxiosRequestConfig, AxiosError } from "axios";

const baseQuery = () =>
  fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_MEDUSA_BASE_URL as string,
    prepareHeaders: (headers, { getState, endpoint }) => {
      console.log("in prepare headers...", endpoint);
      const adminUser = (getState() as any).user.admin;
      console.log("admin user is ", adminUser);
      if (adminUser) {
        console.log("TOKEN IS ", adminUser.api_token);
        headers.set("x-medusa-access-token", `${adminUser.api_token}`);
      }
      const customer = (getState() as any).user.customer;
      console.log("CUSTOMER Is ", customer);
      if (customer && customer.metadata) {
        console.log("cusotmer api token ", customer.metadata.api_token);
        headers.set("x-medusa-access-token", `${customer.metadata.api_token}`);
      }

      console.log("returning headers ", headers);
      console.log("ENTRIES ARE ", headers.entries());
      return headers;
    },
    cache: "no-cache",
    credentials: "include", // This allows server to set cookies
  });
export const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  return baseQuery()(args, api, extraOptions);
};

export const reportingBaseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_REPORTING_SERVICE_BASE_URL as string,
  cache: "no-cache",
  credentials: "include", // This allows server to set cookies
});

export const adsBaseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL as string,
  prepareHeaders: (headers, { getState, endpoint }) => {
    const adminUser = (getState() as any).user.admin;
    console.log("ADM user is ", adminUser);
    if (adminUser) {
      console.log("tok is ", adminUser.api_token);
      headers.set("Authorization", `Bearer ${adminUser.api_token}`);
    }
    return headers;
  },
  cache: "no-cache",
  credentials: "include",
});

const axiosBaseQuery =
  ({
    baseUrl,
  }: {
    baseUrl: string;
  }): BaseQueryFn<
    {
      url: string;
      method: AxiosRequestConfig["method"];
      data?: AxiosRequestConfig["data"];
      params?: AxiosRequestConfig["params"];
    },
    unknown,
    unknown
  > =>
  async ({ url, method, data, params }) => {
    try {
      const result = await axios({ url: baseUrl + url, method, data, params });
      return { data: result.data };
    } catch (axiosError) {
      let err = axiosError as AxiosError;
      return {
        error: {
          status: err.response?.status,
          data: err.response?.data || err.message,
        },
      };
    }
  };
