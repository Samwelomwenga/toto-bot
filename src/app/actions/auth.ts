"use server";

import { headers } from "next/headers";

import { auth } from "@/lib/auth";

type AuthActionResult = {
  error?: string;
};

const getErrorMessage = (error: unknown) =>
  error instanceof Error ? error.message : "An unexpected error occurred";

export async function signInWithEmailAction(data: {
  email: string;
  password: string;
}): Promise<AuthActionResult> {
  try {
    await auth.api.signInEmail({
      body: data,
      headers: await headers(),
    });

    return {};
  } catch (error) {
    return { error: getErrorMessage(error) };
  }
}

export async function signUpWithEmailAction(data: {
  name: string;
  email: string;
  password: string;
}): Promise<AuthActionResult> {
  try {
    await auth.api.signUpEmail({
      body: data,
      headers: await headers(),
    });

    return {};
  } catch (error) {
    return { error: getErrorMessage(error) };
  }
}

export async function requestPasswordResetAction(data: {
  email: string;
  redirectTo: string;
}): Promise<AuthActionResult> {
  try {
    await auth.api.requestPasswordReset({
      body: data,
      headers: await headers(),
    });

    return {};
  } catch (error) {
    return { error: getErrorMessage(error) };
  }
}

export async function resetPasswordAction(data: {
  newPassword: string;
  token: string;
}): Promise<AuthActionResult> {
  try {
    await auth.api.resetPassword({
      body: data,
      headers: await headers(),
    });

    return {};
  } catch (error) {
    return { error: getErrorMessage(error) };
  }
}

export async function signOutAction(): Promise<AuthActionResult> {
  try {
    await auth.api.signOut({
      headers: await headers(),
    });

    return {};
  } catch (error) {
    return { error: getErrorMessage(error) };
  }
}
