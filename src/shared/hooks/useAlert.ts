"use client";

import Swal from "sweetalert2";
import { useTranslations } from "next-intl";

export function useAlerts() {
  const t = useTranslations("alerts");

  const successAlert = (title?: string, text?: string) => {
    return Swal.fire({
      title: title ?? t("successTitle"),
      text: text ?? t("successText"),
      icon: "success",
      confirmButtonText: t("confirmBtn"),
      customClass: {
        popup: "my-popup",
        title: "my-title",
        confirmButton: "my-button",
      },
    });
  };

  const errorAlert = (title?: string, text?: string) => {
    return Swal.fire({
      title: title ?? t("errorTitle"),
      text: text ?? t("errorText"),
      icon: "error",
      confirmButtonText: t("confirmBtn"),
      customClass: {
        popup: "my-popup",
        title: "my-title",
        confirmButton: "my-button",
      },
    });
  };

  const confirmAlert = async (title?: string, text?: string) => {
    const result = await Swal.fire({
      title: title ?? t("warningTitle"),
      text: text ?? t("warningText"),
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: t("yesBtn"),
      cancelButtonText: t("cancelBtn"),
      customClass: {
        popup: "my-popup",
        title: "my-title",
        confirmButton: "my-button",
      },
    });
    return result.isConfirmed;
  };

  return { successAlert, errorAlert, confirmAlert };
}
