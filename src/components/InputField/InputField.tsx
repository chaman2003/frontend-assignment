import React, { useState } from "react";

/**
 * InputField Component - A flexible input component with validation and multiple styles
 * 
 * Component features:
 * - Text input with label, placeholder, helper text, error message
 * - States: disabled, invalid, loading
 * - Variants: filled, outlined, ghost
 * - Sizes: sm, md, lg
 * - Optional: Clear button, password toggle, theme support
 */

// Props interface for the InputField component
interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;                    // Describes the input for the user
  placeholder?: string;              // Shows a hint inside the input field
  helperText?: string;              // Optional text for guidance (e.g., "Password must be 8 characters")
  errorMessage?: string;            // Shows validation errors when the input is invalid
  disabled?: boolean;               // Input is not editable
  invalid?: boolean;                // Input has an error (e.g., wrong format)
  variant?: 'filled' | 'outlined' | 'ghost';  // Visual style variants
  size?: 'sm' | 'md' | 'lg';       // Adjust padding, font size, and height
  // Additional features beyond requirements
  type?: "text" | "password";      // Input type with password toggle support
  loading?: boolean;               // Optionally show a loading spinner inside the input
  clearable?: boolean;             // Shows clear button when input has value
  onClear?: () => void;            // Callback for clear button
}

export function InputField({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  type = "text",
  variant = "outlined",
  size = "md",
  loading = false,
  clearable = false,
  onClear,
}: InputFieldProps) {
  // State for password visibility toggle
  const [showPassword, setShowPassword] = useState(false);

  // Size styles - Adjust padding, font size, and height
  const sizeStyles = {
    sm: "px-2 py-1 text-sm",        // Small: compact for mobile
    md: "px-3 py-2",               // Medium: default balanced size
    lg: "px-4 py-3 text-lg"        // Large: prominent for desktop
  };

  // Variant styles with dark mode support - filled, outlined, ghost
  const variantStyles = {
    filled: "bg-gray-100 dark:bg-gray-800 border border-transparent focus:bg-white dark:focus:bg-gray-700 focus:border-blue-500 dark:focus:border-blue-400",     // Solid background
    outlined: "bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400",  // Only border
    ghost: "bg-transparent border border-transparent focus:border-gray-300 dark:focus:border-gray-600"      // Minimal styling
  };

  // Combine base classes with responsive sizing and variant styling
  const baseClasses = `w-full rounded transition-colors dark:text-white ${sizeStyles[size]} ${variantStyles[variant]}`;
  const errorClasses = invalid ? "border-red-500 focus:border-red-500 dark:border-red-400 dark:focus:border-red-400" : "";
  const disabledClasses = disabled ? "opacity-50 cursor-not-allowed" : "";

  return (
    <div className="mb-4">
      {/* Label: Describes the input for the user */}
      {label && <label className="block mb-1 font-medium dark:text-gray-200">{label}</label>}
      
      <div className="relative">
        {/* Main input field with all styling and functionality */}
        <input
          type={type === "password" && showPassword ? "text" : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}  // Shows a hint inside the input field
          disabled={disabled || loading}
          className={`${baseClasses} ${errorClasses} ${disabledClasses}`}
        />
        
        {/* Loading state: Show a spinner inside the input (optional feature) */}
        {loading && (
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-300 dark:border-gray-600 border-t-blue-500 dark:border-t-blue-400"></div>
          </div>
        )}
        
        {/* Clear button: Clears input value (optional feature) */}
        {clearable && value && !loading && (
          <button
            type="button"
            onClick={onClear}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
          >
            ✕
          </button>
        )}
        
        {/* Password toggle: Shows/hides password input (optional feature) */}
        {type === "password" && !loading && !(clearable && value) && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            {showPassword ? "👁️" : "👁️‍🗨️"}
          </button>
        )}
      </div>
      
      {/* Helper text: Optional text for guidance */}
      {helperText && !invalid && (
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{helperText}</p>
      )}
      
      {/* Error message: Shows validation errors when input is invalid */}
      {invalid && errorMessage && (
        <p className="mt-1 text-sm text-red-500 dark:text-red-400">{errorMessage}</p>
      )}
    </div>
  );
}
