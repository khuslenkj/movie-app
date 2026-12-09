import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { ChangeEventHandler } from "react";
import { Control, useController } from "react-hook-form";

type Props = {
  control: Control;
  name: string;
  placeHolder: string;
  label: string;
};

export const ForumField = ({
  control,
  name,
  placeHolder,
  label,
}: Props) => {
  const { field, fieldState } = useController({ control, name });
  return (
    <Field>
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      <input
        className="w-full h-11 border border-border rounded-xl pl-3 focus:text-black focus:dark:text-white"
        type="text"
        id={field.name}
        {...field}
        placeholder={placeHolder}
        autoComplete="off"
      />
      <FieldError>{fieldState.error?.message}</FieldError>
    </Field>
  );
};
