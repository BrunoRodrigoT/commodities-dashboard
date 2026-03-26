import Toast from "@/components/Toast";
import { IToastProps } from "@/components/Toast/types";
import { toast as sonnerToast } from "sonner";

export default function toast({ duration, ...toast }: Omit<IToastProps, "id">) {
  return sonnerToast.custom((id) => <Toast id={id} {...toast} />, {
    duration,
    position: "top-right",
  });
}

type ApiErrorResponse = {
  errors?: Record<string, string[]>;
  message?: string;
};

export function handleApiErrors(data: ApiErrorResponse) {
  if (data.errors) {
    Object.values(data.errors)
      .flat()
      .forEach((message) => toast({ type: "error", message }));
    return;
  }

  if (data.message) {
    toast({ type: "error", message: data.message });
  }
}

type AlphaVantageResponse = {
  "Error Message"?: string;
  Information?: string;
};

export function handleQuoteErrors(name: string, data: AlphaVantageResponse) {
  if (data["Error Message"]) {
    toast({ type: "error", message: `${name}: ${data["Error Message"]}` });
  }

  if (data["Information"]) {
    toast({ type: "info", message: `${name}: ${data["Information"]}` });
  }
}
