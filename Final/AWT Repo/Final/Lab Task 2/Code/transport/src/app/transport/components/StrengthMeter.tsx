export default function StrengthMeter({ password }: { password: string }) {
  if (!password) return null;

  const score = [password.length >= 8, /[A-Z]/.test(password), /\d/.test(password)].filter(Boolean).length;
  const level =
    score === 3
      ? { label: "Strong", bar: "w-full bg-green-500" }
      : score === 2
        ? { label: "Medium", bar: "w-2/3 bg-yellow-400" }
        : { label: "Weak", bar: "w-1/3 bg-red-500" };

  return (
    <div className="mt-2">
      <div className="h-1.5 w-full rounded-full bg-gray-200">
        <div className={`h-1.5 rounded-full transition-all ${level.bar}`} />
      </div>
      <p className="mt-1 text-xs text-gray-500">{level.label}</p>
    </div>
  );
}
