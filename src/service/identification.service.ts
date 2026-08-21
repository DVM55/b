import type { ApiResponse } from "../model/apiResponse";

import apiBase from "./api";
import type { SendIdentificationRequest, SendIdentificationResponse } from "../model/identification";

export const sendIdentification = async (
  request?: SendIdentificationRequest
) => {
  const response = await apiBase.post<ApiResponse<SendIdentificationResponse>>(
    "/mk/sendIdentification",
    request
  );

  return response.data;
};