"use client";
import React, { useEffect } from "react";
import { signIn } from "next-auth/react";

function Page() {
  async function redirectToLoginPage() {
    await signIn("keycloak");
  }
  useEffect(() => {
    redirectToLoginPage();
  }, []);
}

export default Page;
