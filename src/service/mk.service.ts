import type { ApiResponse } from "../model/apiResponse";
import type { DeviceResponse } from "../model/device";
import type {
  CheckCardPresentRequest,
  CheckCardPresentResponse,
} from "../model/card";

import apiBase from "./api";
import type { IdentificationRequest, IdentificationResponse } from "../model/identification";

export const getDevices = async () => {
  const response = await apiBase.get<ApiResponse<DeviceResponse>>(
    "/mk/devices"
  );

  return response.data;
};

export const checkCardPresent = async (
  request?: CheckCardPresentRequest
) => {
  const response = await apiBase.post<
    ApiResponse<CheckCardPresentResponse>
  >("/mk/checkCard", request);

  return response.data;
};

export const getCardInfo = async (
  request?: IdentificationRequest
) => {
  const response = await apiBase.post<ApiResponse<IdentificationResponse>>(
    "/mk/getCardInfo",
    request
  );

  return response.data;
};