import type {
  IdentificationResponse,
  IcaoData,
  SendIdentificationRequest,
} from "../model/identification";

import "../css/Identification.css";
import { sendIdentification } from "../service/identification.service";
import { useEffect, useState } from "react";

const genderVi = (g?: string | null): string => {
  if (!g) return "";

  const up = g.toUpperCase();

  if (up === "MALE" || up === "M") return "Nam";
  if (up === "FEMALE" || up === "F") return "Nữ";

  return g;
};

const DEVICE_ID = "MK1";

const toDataUrl = (b64?: string | null): string | null => {
  if (!b64) return null;

  return b64.startsWith("data:")
    ? b64
    : `data:image/jpeg;base64,${b64}`;
};

const normalize = (icao: IcaoData) => {
  const d = icao.dg13;

  return {
    idCardNo: d?.idCardNo || icao.docNumber || "",
    name: d?.name || icao.name || "",
    dateOfBirth: d?.dateOfBirth || "",
    gender: d?.gender || genderVi(icao.gender),

    nationality: d?.nationality || "",
    ethnic: d?.ethnic || "",
    religion: d?.religion || "",

    placeOfOrigin: d?.placeOfOrigin || "",
    residenceAddress: d?.residenceAddress || "",
    identification: d?.personalSpecificIdentification || "",

    dateOfIssuance: d?.dateOfIssuance || "",
    dateOfExpiry: d?.dateOfExpiry || "",

    fatherName: d?.fatherName || "",
    motherName: d?.motherName || "",
    spouseName: d?.spouseName || "",

    oldIdCardNumber: d?.oldIdCardNumber || "",
  };
};

interface RowItemProps {
  label: string;
  value?: string | null;
  span?: boolean;
}

const RowItem = ({ label, value, span = false }: RowItemProps) => {
  if (!value) return null;

  return (
    <div className={`id-row ${span ? "id-row--span" : ""}`}>
      <span className="id-row-label">{label}</span>
      <span className="id-row-value">{value}</span>
    </div>
  );
};

interface CheckRowProps {
  label: string;
  detail?: string;
  success: boolean;
}

const CheckRow = ({ label, detail, success }: CheckRowProps) => {
  return (
    <div className={`check-row ${success ? "is-pass" : "is-fail"}`}>
      <span className="check-row-icon">
        {success ? "✓" : "✕"}
      </span>

      <div className="check-row-text">
        <span className="check-row-label">{label}</span>

        {detail && (
          <span className="check-row-detail">
            {detail}
          </span>
        )}
      </div>

      <span className="check-row-status">
        {success ? "Hợp lệ" : "Không hợp lệ"}
      </span>
    </div>
  );
};

interface Props {
  data: IdentificationResponse;
  onReset: () => void;
}

type Status = "idle" | "loading" | "error" | "success";

const Identification = ({ data, onReset }: Props) => {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!message || (status !== "success" && status !== "error")) {
      return;
    }

    const timer = setTimeout(() => {
      setMessage("");
      setStatus("idle");
    }, 5000);

    return () => clearTimeout(timer);
  }, [message, status]);

  const buildSendIdentificationRequest = (
    data: IdentificationResponse,
    deviceId: string
  ): SendIdentificationRequest | null => {
    const icao = data.icaoResponse?.data;

    if (!icao) {
      return null;
    }

    const dg13 = icao.dg13;

    if (!dg13) {
      return null;
    }

    const sex = (() => {
      const gender = dg13.gender;

      if (gender === "Nam") {
        return "M";
      }

      if (gender === "Nữ") {
        return "F";
      }

      return "M";
    })();

    const extraInfo = JSON.stringify({
      validationResult: icao.validationResult
        ? {
            aa: icao.validationResult.aa,
            pa: icao.validationResult.pa,
            ca: icao.validationResult.ca,
          }
        : null,

      rarResponse: icao.rarCheckDsResponse
        ? {
            result: icao.rarCheckDsResponse.responds.result,
            signature: icao.rarCheckDsResponse.signature,
          }
        : null,
    });

    const policyAgreement = JSON.stringify({
      time: new Date().toLocaleString("sv-SE", {
        timeZone: "Asia/Ho_Chi_Minh",
      }),

      content:
        "Tôi đã đọc và đồng ý với chính sách xử lý dữ liệu cá nhân",

      number: dg13.idCardNo || "",

      ref: "https://softdreams.vn/chinh-sach-bao-mat/",
    });

    return {
      id: crypto.randomUUID() || "",

      deviceId,

      nfcImg: icao.faceImage || "",

      policyAgreement,

      extraInfo,

      type: "MK1",

      number: dg13.idCardNo || "",
      name: dg13.name || "",
      dob: dg13.dateOfBirth || "",

      sex,

      nationality: "VNM",

      doe: dg13.dateOfExpiry || "",

      por: dg13.placeOfOrigin || "",

      poo: dg13.residenceAddress || "",

      religion: dg13.religion || "",

      nation: dg13.ethnic || "",

      registerDate: dg13.dateOfIssuance || "",

      symbol: dg13.personalSpecificIdentification || "",

      father: dg13.fatherName || "",
      mother: dg13.motherName || "",
      couple: dg13.spouseName || "",

      identity: dg13.idCardNo || "",
    };
  };

  const sendIdentificationNFC = async () => {
    try {
      setStatus("loading");
      setMessage("Đang gửi thông tin...");

      const request = buildSendIdentificationRequest(
        data,
        DEVICE_ID
      );

      if (!request) {
        throw new Error("Không có dữ liệu định danh");
      }

      await sendIdentification(request);

      setStatus("success");
      setMessage("Gửi thông tin thành công");
    } catch (error: any) {
      setStatus("error");

      setMessage(
        error.response?.data?.message ||
          error.message ||
          "Có lỗi xảy ra. Vui lòng thử lại."
      );
    }
  };

  const icao = data.icaoResponse?.data;

  if (!icao) {
    return (
      <div className="identification-empty">
        <div className="empty-icon">!</div>

        <h2>Không đọc được thông tin từ thẻ</h2>

        <p>
          Vui lòng kiểm tra lại thẻ và thiết bị đọc.
        </p>

        <button
          type="button"
          className="identification-refresh"
          onClick={onReset}
        >
          Làm mới
        </button>
      </div>
    );
  }

  const info = normalize(icao);

  const faceUrl = toDataUrl(icao.faceImage);

  const validation = icao.validationResult;

  const rar = icao.rarCheckDsResponse;

  const hasFamily =
    info.fatherName ||
    info.motherName ||
    info.spouseName;

  return (
    <div className="identification">

      {/* =================================================
          SUCCESS BANNER
      ================================================= */}

      <div className="result-banner">
        <span className="result-banner-icon">
          ✓
        </span>

        XÁC THỰC THÀNH CÔNG
      </div>

      <div className="identification-header">

        <div className="identification-header-info">
          <h1>Thông tin định danh</h1>
        </div>

        <div className="identification-header-actions">

          <button
            type="button"
            className="identification-send"
            onClick={sendIdentificationNFC}
            disabled={status === "loading"}
          >
            {status === "loading"
              ? "Đang gửi..."
              : "Gửi thông tin"}
          </button>

          <button
            type="button"
            className="identification-refresh"
            onClick={onReset}
          >
            Làm mới
          </button>

        </div>
      </div>

      <div className="identification-main">

        {/* =================================================
            IDENTITY CARD
        ================================================= */}

        <div className="id-card">

          <div className="id-card-top">

            <div className="photo-wrapper">
              {faceUrl ? (
                <img
                  src={faceUrl}
                  alt="Ảnh chân dung"
                  className="face-image"
                />
              ) : (
                <div className="face-placeholder">
                  Không có ảnh
                </div>
              )}
            </div>

            <div className="id-card-rows">

              <RowItem
                label="Họ và tên"
                value={info.name}
              />

              <RowItem
                label="Số Căn cước"
                value={info.idCardNo}
              />

              <RowItem
                label="Ngày cấp"
                value={info.dateOfIssuance}
              />

              <RowItem
                label="Ngày sinh"
                value={info.dateOfBirth}
              />

              <RowItem
                label="Có giá trị đến"
                value={info.dateOfExpiry}
              />

              <RowItem
                label="Giới tính"
                value={info.gender}
              />

              <RowItem
                label="Quốc tịch"
                value={info.nationality}
              />

              <RowItem
                label="Dân tộc"
                value={info.ethnic}
              />

              <RowItem
                label="Tôn giáo"
                value={info.religion}
              />

            </div>
          </div>

          <div className="id-card-divider" />

          <div className="id-card-rows id-card-rows--full">

            <RowItem
              label="Quê quán"
              value={info.placeOfOrigin}
              span
            />

            <RowItem
              label="Nơi thường trú"
              value={info.residenceAddress}
              span
            />

            <RowItem
              label="Đặc điểm nhận dạng"
              value={info.identification}
              span
            />

            <RowItem
              label="Số giấy tờ cũ"
              value={info.oldIdCardNumber}
            />

          </div>

          {hasFamily && (
            <>
              <div className="id-card-divider" />

              <div className="id-card-rows">

                <RowItem
                  label="Họ tên cha"
                  value={info.fatherName}
                />

                <RowItem
                  label="Họ tên mẹ"
                  value={info.motherName}
                />

                <RowItem
                  label="Họ tên vợ/chồng"
                  value={info.spouseName}
                />

              </div>
            </>
          )}

        </div>

        {(validation || rar) && (
          <div className="verify-panel">

            <h3 className="verify-panel-title">
              Kiểm tra tính xác thực
            </h3>

            <p className="verify-panel-subtitle">
              Kết quả kiểm tra dữ liệu trên chip
              của thẻ căn cước
            </p>

            <div className="verify-panel-list">

              {validation && (
                <>
                  <CheckRow
                    label="Xác thực chip (AA)"
                    success={validation.aa}
                  />

                  <CheckRow
                    label="Xác thực dữ liệu (PA)"
                    success={validation.pa}
                  />

                  <CheckRow
                    label="Xác thực CA"
                    success={validation.ca}
                  />
                </>
              )}

              {rar && (
                <CheckRow
                  label="Chữ ký Bộ Công an"
                  detail="Xác thực ký số"
                  success={rar.responds.result}
                />
              )}

            </div>
          </div>
        )}

      </div>

      {message && (status === "success" || status === "error") && (
        <div className={`identification-toast toast-${status}`}>

          <div className="identification-toast-icon">
            {status === "success" && "✓"}
            {status === "error" && "✕"}
          </div>

          <div className="identification-toast-content">
            <strong>
              {status === "success" && "Thành công"}
              {status === "error" && "Gửi thất bại"}
            </strong>

            <span>{message}</span>
          </div>

          <button
            type="button"
            className="identification-toast-close"
            onClick={() => {
              setMessage("");
              setStatus("idle");
            }}
          >
            ×
          </button>

        </div>
      )}

    </div>
  );
};

export default Identification;

