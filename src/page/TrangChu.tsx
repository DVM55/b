import { useEffect, useState } from "react";
import {
  getDevices,
  checkCardPresent,
  getCardInfo,
} from "../service/mk.service";
import "../css/TrangChu.css";
import type { IdentificationResponse } from "../model/identification";
import Identification from "./Identification";

type Status = "loading" | "error" | "verify" | "retry-verify" | "success";

const TrangChu = () => {
  const [status, setStatus] = useState<Status>("loading");
  const [message, setMessage] = useState("Đang kết nối thiết bị...");
  const [cardInfo, setCardInfo] = useState<IdentificationResponse | null>(null);

  const init = async () => {
    setStatus("loading");
    setMessage("Đang kết nối thiết bị...");

    try {
      const deviceResult = await getDevices();

      if (deviceResult.status !== 1) {
        setStatus("error");
        setMessage(
          deviceResult.message || "Có lỗi xảy ra. Vui lòng thử lại."
        );
        return;
      }

      if (!deviceResult.data.success) {
        setStatus("error");
        setMessage(
          "Không tìm thấy thiết bị. Vui lòng kiểm tra kết nối."
        );
        return;
      }

      const reader = deviceResult.data.data?.reader;

      console.log("reader", reader);

      const cardResult = await checkCardPresent(
        reader ? { reader } : undefined
      );

      console.log("cardResult", cardResult);

      if (cardResult.status !== 1) {
        setStatus("error");
        setMessage(
          cardResult.message || "Có lỗi xảy ra. Vui lòng thử lại."
        );
        return;
      }

      // Không có thẻ
      if (!cardResult.data.success) {
        setStatus("error");
        setMessage("Vui lòng đặt thẻ CCCD lên đầu đọc!");
        return;
      }

      // Có thẻ
      setStatus("verify");
      setMessage(
        "Vui lòng đặt vân tay lên thiết bị để tiến hành xác thực"
      );
    } catch (error) {
      console.error(error);

      setStatus("error");
      setMessage("Có lỗi xảy ra. Vui lòng thử lại.");
    }
  };

  useEffect(() => {
    init();
  }, []);

  const handleVerify = async () => {
    setStatus("loading");
    setMessage(
      "Đang tiến hành xác thực. Vui lòng giữ vị trí vân tay trên thiết bị"
    );

    try {
      const verifyResponse = await getCardInfo();

      if (verifyResponse.status !== 1) {
        setStatus("error");
        setMessage(
          verifyResponse.message || "Có lỗi xảy ra. Vui lòng thử lại."
        );
        return;
      }

      const data = verifyResponse.data;

      if (!data.verifyResponse.success) {
        setStatus("retry-verify");
        setMessage(
          "Xác thực thất bại. Vui lòng cắm lại thẻ và thử lại."
        );
        return;
      }

      // Xác thực thành công
      setStatus("success");
      setCardInfo(data);

    } catch (error) {
      console.error(error);

      setStatus("error");
      setMessage("Có lỗi xảy ra. Vui lòng thử lại.");
    }
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  /* Màn hình kết quả — thay thế toàn bộ giao diện quét */
  if (status === "success" && cardInfo) {
    return (
      <div className="home">
        <main className="main main--result">
          <Identification data={cardInfo} onReset={init} />
        </main>
      </div>
    );
  }

  return (
    <div className="home">
      <main className="main">
        {/* Device */}
        <div className={`device ${status}`}>
          <div className="device-ring">
            {status === "verify" || status === "retry-verify" ? (
              <div className="fingerprint">
                <div />
                <div />
                <div />
                <div />
              </div>
            ) : (
              <div className="device-icon">
                <div className="reader-line" />
                <div className="reader-card" />
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="content">
          <h2>{message}</h2>

          {/* =========================
              VERIFY
          ========================= */}
          {status === "verify" && (
            <button
              className="verify-button"
              onClick={handleVerify}
            >
              Xác thực
            </button>
          )}

          {/* =========================
              ERROR
          ========================= */}
          {status === "error" && (
            <button
              className="retry"
              onClick={init}
            >
              Thử lại
            </button>
          )}

          {/* =========================
              RETRY VERIFY
          ========================= */}
          {status === "retry-verify" && (
            <div className="action-group">
              <button
                className="verify-button"
                onClick={handleVerify}
              >
                Xác thực lại
              </button>

              <button
                className="refresh-button"
                onClick={handleRefresh}
              >
                Làm mới
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default TrangChu;