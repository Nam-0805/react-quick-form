const BASE_INPUT_STYLE =
  "w-full rounded-md border px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:ring-2";
const NORMAL_STYLE =
  "border-gray-300 focus:border-purple-500 focus:ring-purple-500/30";
const ERROR_STYLE = "border-red-500 focus:border-red-500 focus:ring-red-500/30";

export default function TextField({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  error,
  required = false,
  multiline = false,
}) {
  const errorId = `${name}-error`;
  const InputTag = multiline ? "textarea" : "input";

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm text-gray-800">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>

      <InputTag
        id={name}
        name={name}
        type={multiline ? undefined : type}
        rows={multiline ? 3 : undefined}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${BASE_INPUT_STYLE} ${error ? ERROR_STYLE : NORMAL_STYLE}`}
      />

      {error && (
        <p id={errorId} className="text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
