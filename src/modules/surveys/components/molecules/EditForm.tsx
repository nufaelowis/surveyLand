"use client";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Image from "next/image";
import Input from "@/shared/components/atoms/Input";
import Button from "@/shared/components/atoms/Button";
import { FileText, PiTelegramLogo } from "@/assets/icons/icons";
import { FormEvent, useEffect, useState } from "react";
import { useUpdateSurvey } from "../../hooks/useUpdateSurvey";
import { useTranslations } from "next-intl";
import { useGetSurveyById } from "@/modules/dashboard/surveys/hooks/useGetSurveyById";
import { useAlerts } from "@/shared/hooks/useAlert";
import Loading from "@/app/loading";

interface Prop {
  surveyId: string;
}

function toDatetimeLocal(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  if (isNaN(date.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate(),
  )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function nowAsDatetimeLocal() {
  return toDatetimeLocal(new Date().toISOString());
}

export default function EditForm({ surveyId }: Prop) {
  const { successAlert, errorAlert } = useAlerts();
  const t = useTranslations();
  const { mutate, isPending } = useUpdateSurvey();
  const { data, isPending: isPendingImage } = useGetSurveyById({ surveyId });

  const [formInputs, setFormInputs] = useState({
    title: "",
    description: "",
    deadline: "",
    status: "draft",
  });
  const [deadlineError, setDeadlineError] = useState("");

  useEffect(() => {
    if (data) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing form state from the async survey fetch once it resolves; useState's initial value can't do this since data isn't available on first render
      setFormInputs({
        title: data.title ?? "",
        description: data.description ?? "",
        deadline: toDatetimeLocal(data.deadline),
        status: data.status ?? "draft",
      });
    }
  }, [data]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormInputs((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "deadline") {
      setDeadlineError(
        value && new Date(value) < new Date()
          ? t("dashboard.editSurvey.deadlinePast")
          : "",
      );
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (new Date(formInputs.deadline) < new Date()) {
      setDeadlineError(t("dashboard.editSurvey.deadlinePast"));
      return;
    }

    const payload = {
      ...formInputs,
      deadline: new Date(formInputs.deadline).toISOString(),
    };
    mutate(
      { surveyId, form: payload },
      {
        onSuccess: () => {
          successAlert(t("dashboard.editSurvey.succeeded"));
        },
        onError: () => {
          errorAlert(t("dashboard.editSurvey.failed"));
        },
      },
    );
  };

  const handleCancelData = () => {
    if (data) {
      setFormInputs({
        title: data.title ?? "",
        description: data.description ?? "",
        deadline: toDatetimeLocal(data.deadline),
        status: data.status ?? "draft",
      });
      setDeadlineError("");
    }
  };

  if (isPendingImage) return <Loading />;

  return (
    <form
      onSubmit={handleSubmit}
      className="ds-p-lg w-full flex flex-col gap-4">
      <div className="w-full flex flex-col lg:flex-row lg:items-start gap-4">
        <div className="w-full lg:w-3/5 ds-bg flex flex-col gap-6 p-4.5 rounded-md">
          {/* Title */}
          <div className="flex flex-col gap-2.5">
            <Title size="sm" variant="primary">
              {t("dashboard.editSurvey.title")}{" "}
              <span className="text-red-600">*</span>
            </Title>
            <Text size="xs" variant="secondary" className="normal">
              {t("dashboard.editSurvey.subtitle")}
            </Text>
            <Input
              placeholder={t("dashboard.editSurvey.titlePlaceholder")}
              className="ds-border-gray p-2"
              name="title"
              value={formInputs.title}
              onChange={handleChange}
            />
          </div>
          {/* Description */}
          <div className="flex flex-col gap-2.5">
            <Title size="sm" variant="primary">
              {t("dashboard.editSurvey.description")}{" "}
              <span className="text-red-600">*</span>
            </Title>
            <Text size="xs" variant="secondary" className="normal">
              {t("dashboard.editSurvey.subdescription")}
            </Text>
            <textarea
              placeholder={t("dashboard.editSurvey.descriptionPlaceholder")}
              className="w-full h-29 ds-border-gray p-2 rounded-md"
              name="description"
              value={formInputs.description}
              onChange={handleChange}
            />
          </div>
          {/* Deadline */}
          <div className="flex flex-col gap-2.5">
            <Title size="sm" variant="primary">
              {t("dashboard.editSurvey.deadline")}{" "}
              <span className="text-red-600">*</span>
            </Title>
            <Text size="xs" variant="secondary" className="normal">
              {t("dashboard.editSurvey.subdeadline")}
            </Text>
            <Input
              type="datetime-local"
              className={
                deadlineError ? "border-red-500 p-2" : "ds-border-gray p-2"
              }
              name="deadline"
              min={nowAsDatetimeLocal()}
              value={formInputs.deadline}
              onChange={handleChange}
            />
            {deadlineError && (
              <Text size="xs" className="text-red-600">
                {deadlineError}
              </Text>
            )}
          </div>
          {/* Status */}
          <div className="flex flex-col gap-2.5">
            <Title size="sm" variant="primary">
              {t("dashboard.editSurvey.status")}
            </Title>
            <Text size="xs" variant="secondary" className="normal">
              {t("dashboard.editSurvey.substatus")}
            </Text>
            <select
              className="ds-border-gray p-2 rounded-md"
              name="status"
              value={formInputs.status}
              onChange={handleChange}>
              <option value="draft">🟡 Draft</option>
              <option value="published">🟢 Published</option>
              <option value="closed">🔴 Closed</option>
            </select>
          </div>
        </div>
        {/* Image */}
        <div className="ds-bg flex flex-col gap-3 p-4 rounded-md">
          <div className="flex flex-col gap-2 p-2.5">
            <Title size="sm" variant="primary">
              {t("dashboard.editSurvey.image")}
            </Title>
            <Text size="xs" variant="secondary" className="normal">
              {t("dashboard.editSurvey.subimage")}
            </Text>
          </div>
          {!data ? (
            t("dashboard.editSurvey.surveynotfound")
          ) : data.cover ? (
            <Image
              src={data.cover}
              alt={t("dashboard.editSurvey.surveyimage")}
              width={336}
              height={360}
              className="w-84 h-90"
            />
          ) : (
            <FileText className="w-84 h-90 text-gray-300 dark:text-gray-600" />
          )}
        </div>
      </div>
      {/* Buttons */}
      <div className="ds-bg h-22 flex flex-row justify-between items-center p-2 lg:p-4.5 rounded-md">
        <Button
          onClick={handleCancelData}
          size="sm"
          variant="outline1"
          className="ds-border-sm w-25 lg:w-34 h-9">
          {t("dashboard.editSurvey.cancel")}
        </Button>
        <Button
          type="submit"
          disabled={
            formInputs.title === "" ||
            formInputs.deadline === "" ||
            formInputs.description === "" ||
            !!deadlineError
          }
          size="sm"
          variant="primary"
          className="w-35 lg:w-45 h-9">
          {isPending ? (
            t("dashboard.editSurvey.loading")
          ) : (
            <span className="flex items-center gap-3">
              <PiTelegramLogo className="w-6 h-6" />{" "}
              {t("dashboard.editSurvey.save")}
            </span>
          )}
        </Button>
      </div>
    </form>
  );
}
