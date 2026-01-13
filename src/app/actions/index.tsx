"use server";

import { signIn, signOut } from "@/auth";

export const handleLogout = async () => {
  await signOut({ redirect: false });
};
