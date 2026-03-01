"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/database";
import { User } from "@/lib/models/User";
import { signToken } from "@/lib/jwt";
import { requireAuth } from "@/lib/auth";
import {
  signUpSchema,
  signInSchema,
  updateUserSchema,
  SignUpData,
  SignInData,
  UpdateUserData,
} from "@/lib/validations";
import { createDwollaCustomer } from "./dwolla.actions";
import { extractCustomerIdFromUrl, parseStringify } from "@/lib/utils";
import bcrypt from "bcryptjs";

export async function signUp(data: SignUpData) {
  console.log('from ts', data)
  try {
    const validatedData = signUpSchema.safeParse(data);

    if(!validatedData.success) {
      console.log(validatedData.error);
      return {error: 'Form input validation failed'}
    };

    const hashedPassword = await bcrypt.hash(validatedData.data.password, 10)

    await connectDB();

    const existingUser = await User.findOne({ email: validatedData.data!.email });
    if (existingUser) {
      return { error: "User already exists with this email" };
    }

    const user = await User.create({
      ...validatedData.data, password: hashedPassword
    });

    const token = signToken(user._id.toString(), user.email);

    return {
      success: true,
      user: JSON.parse(JSON.stringify(user)),
    };
  } catch (error: any) {
    if (error.name === "ZodError") {
      return { error: error.errors[0].message };
    }
    return { error: "Failed to create account" };
  }
}

export async function signIn(data: SignInData) {
  try {
    const validatedData = signInSchema.safeParse(data);

    if (!validatedData.success) {
      console.log(validatedData.error);
      return { error: "Form input validation failed" };
    }

    await connectDB();
    const user = await User.findOne({ email: validatedData.data!.email });
    if (!user) {
      console.log('Email does not exist')
      return { error: "Invalid email" };
    }

    const isValidPassword = await user.comparePassword(validatedData.data!.password);
    if (!isValidPassword) {
      console.log('Password is invalid')
      return { error: "Invalid password" };
    }

    const token = await signToken(user._id.toString(), user.email);

    cookies().set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 1, // 1 days
      path: "/",
    });

    return {
      success: true,
      user:  JSON.parse(JSON.stringify(user)),
    };
  } catch (error: any) {
    if (error.name === "ZodError") {
      return { error: error.errors[0].message };
    }
    return { error: "Failed to sign in" };
  }
}

export async function signOut() {
  cookies().delete("auth-token");
  redirect("/sign-in");
}

export async function getCurrentUser() {
  try {
    const user = await requireAuth();
    return parseStringify(user);
  } catch (error) {
    console.log('Failed to get user', error )
    return null;
  }
}

export async function updateUser(data: UpdateUserData) {
  try {
    const user = await requireAuth();
    const validatedData = updateUserSchema.parse(data);

    await connectDB();

    const updatedUser = await User.findByIdAndUpdate(user._id, validatedData, {
      new: true,
      runValidators: true,
    }).select("-password");

    if (!updatedUser) {
      return { error: "User not found" };
    }

    return {
      success: true,
      user: {
        id: updatedUser._id.toString(),
        firstName: updatedUser.firstName,
        lastName: updatedUser.lastName,
        email: updatedUser.email,
        address1: updatedUser.address1,
        city: updatedUser.city,
        state: updatedUser.state,
        postalCode: updatedUser.postalCode,
      },
    };
  } catch (error: any) {
    if (error.name === "ZodError") {
      return { error: error.errors[0].message };
    }
    return { error: "Failed to update user" };
  }
}

export async function deleteUser() {
  try {
    const user = await requireAuth();

    await connectDB();
    await User.findByIdAndDelete(user._id);

    cookies().delete("auth-token");

    return { success: true };
  } catch {
    return { error: "Failed to delete user" };
  }
}
