const axios = require("axios");

export const amplifyGet = async (url: string) => {
  const result = await axios.get(
    `${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}${url}`,
    {
      headers: {
        Authorization: `Authorization: ${localStorage.getItem("api_token")}`,
      },
    },
  );
  return result.data;
};
