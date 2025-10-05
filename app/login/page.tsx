"use client";

import { Formik, Form, Field, ErrorMessage, FormikHelpers } from "formik";
import { useEffect, useState } from "react";
import { SIGN_IN } from "@/data/validation";
import Image from "next/image";
import Link from "next/link";

interface LoginFormValues {
  username: string;
  password: string;
}

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => {
        setIsBlinking(false);
      }, 130);
    }, 4000);

    return () => clearInterval(blinkInterval);
  }, []);

  const initialValues: LoginFormValues = {
    username: "",
    password: "",
  };

  const handleSubmit = (
    values: LoginFormValues,
    { setSubmitting, resetForm }: FormikHelpers<LoginFormValues>
  ) => {
    console.log("Form Data Submitted:", values);
    setSubmitting(false);
    resetForm();
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      <Link href="/" className="w-full h-full flex justify-center mb-5">
        <Image
          src="/aether.svg"
          alt="avatar"
          height={90}
          width={90}
          className=""
        />
      </Link>
      <Formik
        initialValues={initialValues}
        validationSchema={SIGN_IN}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, errors, touched }) => (
          <Form className="bg-white md:w-1/3 mx-auto shadow-2xl text-black md:p-10 p-5 w-10/12 rounded-lg">
            <div className="flex items-center justify-center">
              <div
                className="bg-[url('/bg-rounded.png')] bg-center bg-cover bg-no-repeat h-[140px] w-[140px] overflow-hidden relative group"
                style={{ clipPath: "circle(50% at center)" }}
              >
                <div className="move-element w-full h-full relative">
                  <Image
                    src="/avatar.png"
                    alt="avatar"
                    height={120}
                    width={120}
                    className="absolute left-0 right-0 mx-auto -bottom-1.5 bouncing-element"
                  />

                  {/* Consolidated eye images with more explicit positioning */}
                  <div className="absolute bottom-10 left-0 right-0 mx-auto flex justify-center group">
                    <Image
                      src="/open_eyes.png"
                      alt="open eyes"
                      height={40}
                      width={40}
                      className={`move-element group-hover:opacity-0 transition-opacity duration-300 ${
                        isBlinking ? "opacity-0" : "opacity-100"
                      }`}
                    />
                    <Image
                      src="/blink_eyes.png"
                      alt="blinking eyes"
                      height={40}
                      width={40}
                      className={`absolute move-element transition-opacity duration-300 ${
                        isBlinking ? "opacity-100" : "opacity-0"
                      } group-hover:opacity-0`}
                    />
                    <Image
                      src="/close_eyes.png"
                      alt="close eyes"
                      height={40}
                      width={40}
                      className={`absolute move-element opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    />
                  </div>
                </div>
              </div>
            </div>
            <h2 className="!text-gray-800 font-bold text-2xl border-b border-gray-300 pb-5">
              Sign In
            </h2>

            <div className="flex flex-col gap-2 mt-5">
              <label htmlFor="username" className="text-black font-semibold">
                Username *
              </label>
              <Field
                type="text"
                name="username"
                className={`p-2 border-[1px] rounded-md ${
                  touched.username && errors.username
                    ? "border-red-500"
                    : "border-gray-500"
                }`}
              />
              <ErrorMessage
                name="username"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>
            <div className="flex justify-end mt-2">
              <p className="underline">Forgot Password?</p>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="text-black font-semibold">
                Password *
              </label>
              <div className="relative">
                <Field
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className={`p-2 border-[1px] rounded-md w-full ${
                    touched.password && errors.password
                      ? "border-red-500"
                      : "border-gray-500"
                  }`}
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <ErrorMessage
                name="password"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>
            <Link href="/login">
              <button
                type="submit"
                disabled={isSubmitting}
                className="capitalize w-full border font-semibold bg-gray-100 mt-7 p-2 rounded-md hover:bg-gray-200 disabled:opacity-50"
              >
                Sign In
              </button>
            </Link>
            <div className="flex justify-center mt-5">
              <Link href="/sign-up">
                <button className="font-semibold text-gray-800 underline">
                  Create Account
                </button>
              </Link>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Login;
