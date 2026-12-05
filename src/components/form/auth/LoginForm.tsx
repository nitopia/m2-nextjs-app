"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";

interface LoginRequestType {
  email: string;
  password: string;
}

export default function LoginForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  // useForm (register, handleSubmit, formState)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginRequestType>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // logic handle login
  const onHandleLoginForm: SubmitHandler<LoginRequestType> = async (data) => {
    setServerError(null);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (!response.ok) {
        setServerError(responseData?.message ?? "Login failed");
        return;
      }

      console.log("=====> UserLoginData: ", responseData);

      // the refresh token cookie is set by the API route, so just go to the dashboard
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      console.log(error);
      setServerError("Something went wrong");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onHandleLoginForm)}
      className="flex flex-col gap-3"
    >
      <input
        type="email"
        placeholder="Email"
        {...register("email", { required: "Email is required" })}
      />
      {errors.email && <p>{errors.email.message}</p>}

      <input
        type="password"
        placeholder="Password"
        {...register("password", { required: "Password is required" })}
      />
      {errors.password && <p>{errors.password.message}</p>}

      {serverError && <p>{serverError}</p>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}
