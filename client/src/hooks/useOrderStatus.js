import { useEffect, useState } from "react";
import { buildApiUrl } from "../services/api";

export function useOrderStatus(orderId, initialStatus = null) {
  const [status, setStatus] = useState(initialStatus);

  useEffect(() => {
    setStatus(initialStatus);
  }, [initialStatus, orderId]);

  useEffect(() => {
    if (!orderId || typeof EventSource === "undefined") {
      return undefined;
    }

    const eventSource = new EventSource(buildApiUrl(`/api/orders/${orderId}/stream`));

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setStatus(data.status);
    };

    return () => eventSource.close();
  }, [orderId]);

  return status;
}
