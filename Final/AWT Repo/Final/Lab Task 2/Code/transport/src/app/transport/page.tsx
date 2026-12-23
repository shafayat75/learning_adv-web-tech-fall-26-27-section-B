"use client";

import { useEffect, useState } from "react";
import FormField, { fieldClass } from "./components/FormField";
import PassCard, { Pass } from "./components/PassCard";
import StrengthMeter from "./components/StrengthMeter";
import { FieldName, FormValues, ROUTES, SLOTS, initialValues, validate } from "./validate";

const STORAGE_KEY = "lastTransportPass";

export default function TransportPage() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [pass, setPass] = useState<Pass | null>(null);

  // Errors are calculated on every render, so they update live while typing
  const errors = validate(values);
  const errorCount = Object.keys(errors).length;

  // Show the last saved application after a reload
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setPass(JSON.parse(saved));
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value, type } = e.target;
    const newValue = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setValues((prev) => ({ ...prev, [name]: newValue }));
  }

  function handleBlur(e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  const errorFor = (name: FieldName) => (touched[name] ? errors[name] : undefined);
  const isValid = (name: FieldName) => Boolean(touched[name]) && !errors[name];

  // Props shared by every text-like input
  const bind = (name: Exclude<FieldName, "terms">) => ({
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    error: errorFor(name),
    valid: isValid(name),
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const allTouched = Object.fromEntries(Object.keys(values).map((key) => [key, true]));
    setTouched(allTouched);
    if (Object.keys(validate(values)).length > 0) return;

    // Passwords are deliberately left out of the saved data
    const { fullName, studentId, route, slot, months } = values;
    const newPass = { fullName: fullName.trim(), studentId, route, slot, months };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newPass));
    setPass(newPass);
  }

  function handleReset() {
    localStorage.removeItem(STORAGE_KEY);
    setValues(initialValues);
    setTouched({});
    setPass(null);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      {pass ? (
        <PassCard pass={pass} onReset={handleReset} />
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid w-full max-w-3xl grid-cols-1 gap-4 rounded-xl bg-white p-6 text-gray-900 shadow-lg md:grid-cols-2"
        >
          <h1 className="text-2xl font-bold md:col-span-2">AIUB Transport Pass</h1>

          <FormField label="Full Name" {...bind("fullName")} />
          <FormField label="Student ID" placeholder="23-51234-1" {...bind("studentId")} />
          <FormField label="AIUB Email" type="email" {...bind("email")} />
          <FormField label="Mobile" type="tel" placeholder="01XXXXXXXXX" {...bind("mobile")} />

          <div>
            <label htmlFor="route" className="mb-1 block text-sm font-medium text-gray-700">Route</label>
            <select
              id="route"
              name="route"
              value={values.route}
              onChange={handleChange}
              onBlur={handleBlur}
              className={fieldClass(errorFor("route"), isValid("route"))}
            >
              <option value="">Select a route</option>
              {ROUTES.map((route) => (
                <option key={route} value={route}>{route}</option>
              ))}
            </select>
            {errorFor("route") && <p className="mt-1 text-sm text-red-600">{errorFor("route")}</p>}
          </div>

          <fieldset>
            <legend className="mb-1 text-sm font-medium text-gray-700">Pickup Slot</legend>
            <div className={`${fieldClass(errorFor("slot"), isValid("slot"))} flex flex-wrap gap-3`}>
              {SLOTS.map((slot) => (
                <label key={slot} className="flex items-center gap-1 text-sm">
                  <input
                    type="radio"
                    name="slot"
                    value={slot}
                    checked={values.slot === slot}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {slot}
                </label>
              ))}
            </div>
            {errorFor("slot") && <p className="mt-1 text-sm text-red-600">{errorFor("slot")}</p>}
          </fieldset>

          <FormField label="Months" type="number" min={1} max={6} {...bind("months")} />
          <div className="hidden md:block" />

          <FormField label="Password" type="password" {...bind("password")}>
            <StrengthMeter password={values.password} />
          </FormField>
          <FormField label="Confirm Password" type="password" {...bind("confirmPassword")} />

          <div className="md:col-span-2">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="terms"
                checked={values.terms}
                onChange={handleChange}
                onBlur={handleBlur}
                className="h-4 w-4"
              />
              I accept the transport rules
            </label>
            {errorFor("terms") && <p className="mt-1 text-sm text-red-600">{errorFor("terms")}</p>}
          </div>

          <div className="md:col-span-2">
            {errorCount > 0 && (
              <p className="mb-2 text-sm text-orange-600">
                {errorCount} {errorCount === 1 ? "field needs" : "fields need"} attention
              </p>
            )}
            <button
              type="submit"
              disabled={errorCount > 0}
              className="w-full rounded-lg bg-blue-600 py-2 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              Apply
            </button>
          </div>
        </form>
      )}
    </main>
  );
}
