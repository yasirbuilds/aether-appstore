"use client";

import { Formik, Form, Field } from "formik";
import { useRouter } from "next/navigation";
import { REGISTER } from "@/data/validation";

const CTASection = () => {
  const router = useRouter();

  const initialValues = {
    email: "",
  };

  const handleSubmit = (values: { email: string }) => {
    router.push(`/sign-up?email=${encodeURIComponent(values.email)}`);
  };

  return (
    <div className="flex flex-col justify-center items-center w-10/12 mx-auto pb-12 pt-12 md:pt-0">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="md:w-1/2">
          <h3 className="text-primary/80 text-xl font-semibold">
            Revolutionize Your Workflow
          </h3>
          <h2 className="md:text-5xl text-3xl font-bold mb-5 mt-2">
            Build Smarter Solutions with AI-Powered Tools
          </h2>
          <p className="text-gray-800 md:text-xl">
            Discover the freedom to create custom AI workflows that align
            perfectly with your goals. With aetherOS, unlock the potential of
            advanced AI models and tools tailored to your unique needs.
          </p>
        </div>
        <div className="md:w-1/2 w-full mt-7 md:mt-0">
          <Formik
            initialValues={initialValues}
            validationSchema={REGISTER}
            onSubmit={handleSubmit}
          >
            {({ errors, touched, handleSubmit }) => (
              <Form onSubmit={handleSubmit}>
                <div className="flex flex-col w-full">
                  <h3 className="text-primary/80 mb-3 text-xl font-semibold text-left md:w-9/12 md:self-center">
                    Get started free
                  </h3>
                  <div className="flex flex-col w-full items-center gap-4">
                    <div className="md:w-9/12 w-full">
                      <Field
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        className={`p-2.5 px-4 w-full rounded-full outline-none bg-gray-100 border-[1px] ${
                          touched.email && errors.email
                            ? "border-red-500"
                            : "border-gray-400"
                        }`}
                      />
                      <div className="mt-1">
                        {touched.email && errors.email && (
                          <div className="text-red-500 text-sm pl-3">
                            {errors.email}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="md:w-9/12 w-full">
                      <button
                        type="submit"
                        className="bg-primary/80 rounded-full px-4 py-2 w-full text-white md:text-xl"
                      >
                        Register
                      </button>
                    </div>
                  </div>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default CTASection;
