"use client";

import { SIGN_UP } from "@/data/validation";
import { Formik, Form, Field, ErrorMessage, FormikHelpers } from "formik";
import { useSearchParams } from "next/navigation";

interface SignUpFormValues {
  username: string;
  email: string;
  password: string;
  privacyPolicy: boolean;
}

const SignUp = () => {
  const searchParams = useSearchParams();
  const initialValues: SignUpFormValues = {
    username: "",
    email: searchParams.get("email") || "",
    password: "",
    privacyPolicy: false,
  };

  const handleSubmit = (
    values: SignUpFormValues,
    { setSubmitting, resetForm }: FormikHelpers<SignUpFormValues>
  ) => {
    console.log("Form Data Submitted:", values);
    setSubmitting(false);
    resetForm();
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center mt-20">
      <Formik
        initialValues={initialValues}
        validationSchema={SIGN_UP}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, errors, touched }) => (
          <Form className="bg-white md:w-1/3 mx-auto shadow-2xl text-black md:p-10 p-5 w-10/12 rounded-lg">
            <h2 className="!text-gray-800 font-bold text-2xl border-b border-gray-300 pb-5">
              Sign Up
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

            <div className="flex flex-col gap-2 my-5">
              <label htmlFor="email" className="text-black font-semibold">
                Email address *
              </label>
              <Field
                type="email"
                name="email"
                className={`p-2 border-[1px] rounded-md ${
                  touched.email && errors.email
                    ? "border-red-500"
                    : "border-gray-500"
                }`}
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="text-black font-semibold">
                Password *
              </label>
              <Field
                type="password"
                name="password"
                className={`p-2 border-[1px] rounded-md ${
                  touched.password && errors.password
                    ? "border-red-500"
                    : "border-gray-500"
                }`}
              />
              <ErrorMessage
                name="password"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>

            <div className="flex items-center gap-2 mt-5">
              <Field
                type="checkbox"
                name="privacyPolicy"
                id="future-popup"
                className="form-checkbox h-3 w-3 rounded-sm text-blue-600 bg-transparent"
              />
              <p>
                I agree to the <span className="underline">Privacy Policy</span>
                . *
              </p>
            </div>
            <ErrorMessage
              name="privacyPolicy"
              component="div"
              className="text-red-500 text-sm"
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="capitalize w-full font-semibold border bg-gray-100 mt-7 p-2 rounded-md hover:bg-gray-200 disabled:opacity-50"
            >
              Create an account
            </button>
          </Form>
        )}
      </Formik>

      <div className="mt-7 flex flex-col items-center">
        <p className="text-center text-black">Already have an account?</p>
        <button className="font-semibold text-gray-800 underline">
          Sign In
        </button>
      </div>
    </div>
  );
};

export default SignUp;
