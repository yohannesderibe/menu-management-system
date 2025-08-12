interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  required?: boolean;
   errorText?: string;
}

const Input = ({ label, required, errorText, ...props }: InputProps) => (
  <div className="flex flex-col space-y-1 w-full">
    <label className="text-sm font-medium text-gray-700">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      {...props}
      className="rounded-md px-3 py-2 border text-sm text-black placeholder-gray-400 bg-white 
        focus:outline-none focus:border-[rgba(60,163,43,1)] 
        focus:ring-4 focus:ring-[rgba(60,163,43,0.25)] 
        border-gray-300 transition duration-200"
    />
    {errorText && (
      <p className="text-xs text-red-600 mt-1">{errorText}</p>
    )}
  </div>
);

export default Input;
