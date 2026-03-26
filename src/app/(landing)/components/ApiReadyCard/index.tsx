"use client";

import { Wifi } from "lucide-react";
import React from "react";
import LimitExceededModal from "@/components/LimitExceededModal";
import { useApiKey } from "@/stores/ApiKeyState";

export default function ApiReadyCard() {
  const { apiKey } = useApiKey();
  const [showReadyMessage, setShowReadyMessage] = React.useState(!!apiKey);

  React.useEffect(() => {
    setShowReadyMessage(!!apiKey);
  }, [apiKey]);

  if (!showReadyMessage) {
    return null;
  }

  return (
    <>
      <LimitExceededModal />
    </>
  );
}
