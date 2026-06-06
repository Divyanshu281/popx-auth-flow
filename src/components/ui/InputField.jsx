import { REQUIRED_MARK } from "../../constants/content";

export function InputField({ id, label, placeholder, type, value, onChange, required }) {
  return (
    <div className="relative w-full">
      <label htmlFor={id} className="absolute -top-2 left-3 bg-surface px-1 font-rubik text-[13px] text-brand">
        {label}
        {required ? REQUIRED_MARK : ""}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="h-[40px] w-full rounded-[6px] border border-muted bg-surface px-3 font-rubik text-sm text-dark outline-none placeholder:text-dark focus:border-brand"
      />
    </div>
  );
}
