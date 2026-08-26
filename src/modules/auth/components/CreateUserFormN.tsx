"use client";
import React from "react";
import { useCreateUser } from "../hooks/useCreateUser";
import InputForm from "@/shared/components/atoms/Input";
import Button from "@/shared/components/atoms/Button";
import { useState } from "react";
import { successAlert, errorAlert } from "@/shared/utils/sweetAlert";

export function CreateUserFormN() {
  const { mutate, isPending } = useCreateUser();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSumbit = (e: React.FormEvent) => {
    e.preventDefault();

    mutate(form, {
      onSuccess: () => {
        successAlert("تم انشاء متسخدم بنجاح ");
      },
      onError: () => {
        errorAlert("حصل خطا حاول مره اخري");
      },
    });
  };
  return (
    <div className=" ds-bg mx-auto p-10 rounded-2xl">
      <form onSubmit={handleSumbit}>
        <InputForm
          name="name"
          placeholder="Enter Username"
          onChange={handleChange}
        />
        <InputForm
          name="email"
          placeholder="Enter Your Email"
          onChange={handleChange}
        />
        <InputForm
          name="password"
          placeholder="Enter Your Password"
          onChange={handleChange}
        />
        <Button type="submit" size="md">
          {isPending ? "loading" : "create User"}
        </Button>
      </form>
    </div>
  );
}
