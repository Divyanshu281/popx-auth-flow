import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { InputField } from "../components/ui/InputField";
import { REGISTER, REQUIRED_MARK, ROUTES } from "../constants/content";

const initialFormValues = REGISTER.fields.reduce((values, field) => ({ ...values, [field.id]: "" }), {});

export default function RegisterPage() {
  const navigate = useNavigate();
  const [formValues, setFormValues] = useState(initialFormValues);
  const [agency, setAgency] = useState(REGISTER.agencyOptions[0]);

  const updateField = (id) => (event) => {
    setFormValues((currentValues) => ({
      ...currentValues,
      [id]: event.target.value,
    }));
  };

  return (
    <main className="min-h-screen bg-surface px-5 pb-10 pt-10 font-rubik">
      <form className="mx-auto flex min-h-[calc(100vh-80px)] max-w-[375px] flex-col" onSubmit={(event) => event.preventDefault()}>
        <h1 className="mb-6 whitespace-pre-line text-[28px] font-medium leading-[36px] text-dark">{REGISTER.heading}</h1>
        <div className="space-y-4">
          {REGISTER.fields.map((field) => (
            <InputField
              key={field.id}
              id={field.id}
              label={field.label}
              placeholder={field.placeholder}
              type={field.type}
              value={formValues[field.id]}
              onChange={updateField(field.id)}
              required={field.required}
            />
          ))}
        </div>

        <fieldset className="mt-4">
          <legend className="mb-2 font-rubik text-sm text-dark">
            {REGISTER.agencyLabel}
            {REQUIRED_MARK}
          </legend>
          <div className="flex items-center gap-6">
            {REGISTER.agencyOptions.map((option) => {
              const isSelected = agency === option;

              return (
                <label key={option} className="flex cursor-pointer items-center gap-2 font-rubik text-sm text-dark">
                  <input
                    type="radio"
                    name="agency"
                    value={option}
                    checked={isSelected}
                    onChange={(event) => setAgency(event.target.value)}
                    className="sr-only"
                  />
                  <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full border border-brand">
                    {isSelected ? <span className="h-[12px] w-[12px] rounded-full bg-brand" /> : null}
                  </span>
                  {option}
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-auto pt-6">
          <Button label={REGISTER.submitBtn} variant="primary" onClick={() => navigate(ROUTES.account)} />
        </div>
      </form>
    </main>
  );
}
