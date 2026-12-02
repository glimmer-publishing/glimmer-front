"use client";

import { useState } from "react";
import { FormikErrors, FormikTouched } from "formik";
import FormInput from "./FormInput";

type FormPasswordInputProps = {
  /* The Formik field it reads and writes. */
  fieldName: string;
  /* Floating label of the field. */
  placeholder: string;
  /* Formik's errors; this field's is shown under it. */
  errors: FormikErrors<Record<string, string>>;
  /* Formik's touched map; an error shows once the field is touched. */
  touched: FormikTouched<Record<string, string>>;
  /* Marks the label with an asterisk. */
  isRequired?: boolean;
};

/**
 * A Formik password field with a button that shows or hides what was typed.
 */
export default function FormPasswordInput({
  fieldName,
  placeholder,
  errors,
  touched,
  isRequired = false,
}: FormPasswordInputProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative">
      <FormInput
        fieldName={fieldName}
        placeholder={placeholder}
        inputType={isVisible ? "text" : "password"}
        isRequired={isRequired}
        errors={errors}
        touched={touched}
        fieldClassName="pr-20"
      />
      <button
        type="button"
        onClick={() => setIsVisible((visible) => !visible)}
        className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-[11px] lg:text-[12px] text-placeholder xl:hover:text-black focus-visible:text-black transition duration-300 ease-in-out"
      >
        {isVisible ? "Сховати" : "Показати"}
      </button>
    </div>
  );
}
