"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";

import { LoginService } from "@/services/authServices";
import { Input } from "@/components/ui/input";
import { useEffect } from "react";

const loginSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export default function LoginForm() {
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  const router = useRouter();


  async function onSubmit(data: z.infer<typeof loginSchema>) {
    const model: LoginRequest = {
      UserName: data.username,
      Password: data.password,
    };

    try {
      await LoginService(model);
      toast.success("Logged in!");
      router.push("/main/");
    } catch (err: any) {
      if (err.message.includes("404")) {
        toast.error("Username or password is incorrect");
      } else {
        toast.error("Server error, try again later");
      }
    }
  }

  return (
    <div className="w-full h-full flex items-center justify-center">
      <Card className="w-full sm:max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Login</CardTitle>
          <CardDescription>
            Enter your credentials to access your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="username"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="login-username">Username</FieldLabel>
                    <Input
                      {...field}
                      id="login-username"
                      className="py-4 px-3 font-bold"
                      placeholder="Enter username"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="login-password">Password</FieldLabel>
                    <Input
                      {...field}
                      id="login-password"
                      type="password"
                      className="py-4 px-3"
                      placeholder="Enter password"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col gap-3">
          <div className="flex w-full gap-2">
            <Button
              type="submit"
              className="text-[14px] font-bold p-4"
              onClick={form.handleSubmit(onSubmit)}
            >
              Login
            </Button>
            <Button
              type="button"
              className="text-[14px] font-bold p-4"
              variant="outline"
              onClick={() => form.reset()}
            >
              Reset
            </Button>
          </div>
          <div className="w-full text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Button
              type="button"
              variant="link"
              className="h-auto p-0 text-sm"
              onClick={() => router.push("/register")}
            >
              Create one
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
