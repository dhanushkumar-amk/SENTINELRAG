"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";

const signUpSchema = z
  .object({
    email: z
      .string()
      .min(1, "Email is required")
      .email("Please enter a valid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters"),
    confirmPassword: z
      .string()
      .min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type SignUpFormValues = z.infer<typeof signUpSchema>;

function GithubIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export default function SignUpPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: SignUpFormValues) => {
    setIsSubmitting(true);
    console.log("Sign Up submitted:", data);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSubmitting(false);
  };

  const handleGithubSignUp = () => {
    console.log("Continue with GitHub clicked (Sign Up)");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-8">
      {/* SentinelRAG Wordmark */}
      <Link
        href="/"
        className="mb-6 text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-accent-primary"
      >
        SentinelRAG
      </Link>

      {/* Centered Auth Card */}
      <Card className="w-full max-w-[400px] border-border p-4 sm:p-6 shadow-sm">
        <CardHeader className="px-0 pt-0 pb-4 text-center">
          <CardTitle className="text-xl font-semibold text-foreground">
            Create an account
          </CardTitle>
          <CardDescription className="mt-1 text-xs text-muted-foreground">
            Enter your details below to create your SentinelRAG account
          </CardDescription>
        </CardHeader>

        <CardContent className="px-0 pb-0">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FieldGroup className="gap-4">
              {/* Email Field */}
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  disabled={isSubmitting}
                  {...register("email")}
                />
                {errors.email && (
                  <FieldError
                    className="mt-1 text-xs font-semibold text-foreground"
                    errors={[{ message: errors.email.message }]}
                  />
                )}
              </Field>

              {/* Password Field */}
              <Field>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  disabled={isSubmitting}
                  {...register("password")}
                />
                {errors.password && (
                  <FieldError
                    className="mt-1 text-xs font-semibold text-foreground"
                    errors={[{ message: errors.password.message }]}
                  />
                )}
              </Field>

              {/* Confirm Password Field */}
              <Field>
                <FieldLabel htmlFor="confirmPassword">Confirm password</FieldLabel>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  disabled={isSubmitting}
                  {...register("confirmPassword")}
                />
                {errors.confirmPassword && (
                  <FieldError
                    className="mt-1 text-xs font-semibold text-foreground"
                    errors={[{ message: errors.confirmPassword.message }]}
                  />
                )}
              </Field>
            </FieldGroup>

            {/* Primary Submit Button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-10 bg-accent-primary text-white hover:bg-accent-primary/90 transition-colors font-medium text-sm rounded-md"
            >
              {isSubmitting ? (
                <>
                  <Spinner className="mr-2 size-4" />
                  Creating account...
                </>
              ) : (
                "Create Account"
              )}
            </Button>

            {/* Separator with "or" */}
            <div className="relative my-4 flex items-center justify-center">
              <Separator className="absolute w-full" />
              <span className="relative bg-card px-2 text-xs text-muted-foreground">
                or
              </span>
            </div>

            {/* GitHub Button */}
            <Button
              type="button"
              variant="outline"
              onClick={handleGithubSignUp}
              disabled={isSubmitting}
              className="w-full h-10 font-medium text-sm rounded-md"
            >
              <GithubIcon className="mr-2 size-4" />
              Continue with GitHub
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Link to Sign In */}
      <p className="mt-6 text-center text-xs text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-medium text-foreground underline underline-offset-4 hover:text-accent-primary transition-colors"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
