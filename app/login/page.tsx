"use client";

import { Formik, Form, Field, ErrorMessage, FormikHelpers } from "formik";
import { useState } from "react";
import { SIGN_IN } from "@/data/validation";

interface LoginFormValues {
  username: string;
  password: string;
}

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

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
      <Formik
        initialValues={initialValues}
        validationSchema={SIGN_IN}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, errors, touched }) => (
          <Form className="bg-white md:w-1/3 mx-auto shadow-2xl text-black md:p-10 p-5 w-10/12 rounded-lg">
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

            <button
              type="submit"
              disabled={isSubmitting}
              className="capitalize w-full border font-semibold bg-gray-100 mt-7 p-2 rounded-md hover:bg-gray-200 disabled:opacity-50"
            >
              Sign In
            </button>
            <div className="flex justify-center mt-5">
              <button className="font-semibold text-gray-800 underline">
                Create Account
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Login;
