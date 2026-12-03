import { ValidationError, type AnyObjectSchema, type InferType } from "yup";

/* The first error of each field, in the form's own messages. */
export type FieldErrors<Values> = Partial<Record<keyof Values, string>>;

/**
 * Form values through the same schema the browser uses, for a server
 * action: the cleaned values, or the first error of each field.
 */
export const validateForm = async <Schema extends AnyObjectSchema>(
  schema: Schema,
  values: unknown
): Promise<
  | { values: InferType<Schema> }
  | { fieldErrors: FieldErrors<InferType<Schema>> }
> => {
  try {
    return {
      values: await schema.validate(values, {
        abortEarly: false,
        stripUnknown: true,
      }),
    };
  } catch (error) {
    if (!(error instanceof ValidationError)) throw error;

    const fieldErrors: FieldErrors<InferType<Schema>> = {};
    error.inner.forEach(({ path, message }) => {
      const field = path as keyof InferType<Schema> | undefined;
      if (field && !fieldErrors[field]) fieldErrors[field] = message;
    });
    return { fieldErrors };
  }
};
