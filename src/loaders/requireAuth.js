// src/loaders/requireAuth.js
import { redirect } from "react-router-dom";
import axios from "../lib/axios";
import { getLoggedInUser } from "../lib/auth";
import { userStore } from "@/stores/userStore";

export async function requireAuth() {
  try {
    const { data } = await axios.get("/api/v2/user");

    // ✅ if user exists, allow access
    if (data?.id) {
      return data;
    }
    return data;
    // fallback (just in case API returns custom error)
    //throw redirect("/");

  } catch (error) {
    // ✅ Laravel Sanctum typically returns 401
    if (error.response?.status === 401) {
      throw redirect("/");
    }

    // optional: handle other errors differently
    throw error;
  }
}

export async function isLoggedIn() {
  try {
    const { data } = await axios.get("/api/v2/user");

    if (data?.id) {
      return redirect("/account");
    }

    return null;
  } catch (e) {
    return null;
  }
}