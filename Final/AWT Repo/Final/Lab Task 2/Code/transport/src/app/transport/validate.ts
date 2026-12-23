export const ROUTES = ["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"];
export const SLOTS = ["7:00 AM", "8:30 AM", "10:00 AM"];
export const FEE_PER_MONTH = 1500;

export type FormValues = {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  slot: string;
  months: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
};

export type FieldName = keyof FormValues;
export type FormErrors = Partial<Record<FieldName, string>>;

export const initialValues: FormValues = {
  fullName: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  slot: "",
  months: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

export function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const name = values.fullName.trim();

  if (name.length < 3 || !/^[A-Za-z ]+$/.test(name))
    errors.fullName = "Enter your full name (letters only)";
  if (!/^\d{2}-\d{5}-\d$/.test(values.studentId))
    errors.studentId = "ID must look like 23-51234-1";
  if (!/^[^\s@]+@student\.aiub\.edu$/.test(values.email))
    errors.email = "Use your AIUB student email";
  if (!/^01[3-9]\d{8}$/.test(values.mobile))
    errors.mobile = "Enter a valid BD mobile number";
  if (!ROUTES.includes(values.route)) errors.route = "Select a route";
  if (!SLOTS.includes(values.slot)) errors.slot = "Choose a pickup slot";
  if (!/^[1-6]$/.test(values.months)) errors.months = "Months must be 1 to 6";
  if (!/^(?=.*[A-Z])(?=.*\d).{8,}$/.test(values.password))
    errors.password = "Weak password";
  if (values.confirmPassword === "" || values.confirmPassword !== values.password)
    errors.confirmPassword = "Passwords do not match";
  if (!values.terms) errors.terms = "You must accept the transport rules";

  return errors;
}
