import React, { useState } from "react";
import { InputField } from "../components/InputField/InputField";

/**
 * InputField Storybook Stories
 * 
 * Comprehensive documentation showcasing all component features:
 * - All variants (filled, outlined, ghost)
 * - All sizes (sm, md, lg)  
 * - All states (disabled, invalid, loading)
 * - Optional features (clear button, password toggle)
 * - Accessibility best practices
 * - Theme support and responsive design
 */

export default {
  title: "Components/InputField",
  component: InputField,
  parameters: {
    docs: {
      description: {
        component: 'A flexible input field component with multiple variants, sizes, and states. Supports validation, loading states, password toggle, and clear functionality.',
      },
    },
  },
  // ArgTypes configuration for component interface
  argTypes: {
    variant: {
      control: 'select',
      options: ['filled', 'outlined', 'ghost'],
      description: 'Visual style variant',
    },
    size: {
      control: 'select', 
      options: ['sm', 'md', 'lg'],
      description: 'Size of the input field',
    },
    type: {
      control: 'select',
      options: ['text', 'password'],
      description: 'Input type for different use cases',
    },
    loading: {
      control: 'boolean',
      description: 'Shows loading spinner',
    },
    clearable: {
      control: 'boolean',
      description: 'Shows clear button when input has value (optional feature)',
    },
  },
};

// Template for interactive stories with controlled state
function Template(args) {
  const [value, setValue] = useState(args.value || "");
  return (
    <InputField 
      {...args} 
      value={value} 
      onChange={(e) => setValue(e.target.value)}
      onClear={() => setValue('')}
    />
  );
}

// Default story - basic InputField demonstration
export const Default = Template.bind({});
Default.args = {
  label: "Username",
  placeholder: "Enter your username",
  helpText: "This will be your display name",
};

// Variants showcase - demonstrates all variant options
export const Variants = () => (
  <div className="space-y-4">
    <InputField variant="outlined" label="Outlined" placeholder="Default outlined style" />
    <InputField variant="filled" label="Filled" placeholder="Filled background style" />
    <InputField variant="ghost" label="Ghost" placeholder="Minimal ghost style" />
  </div>
);

// Sizes showcase - demonstrates all size options  
export const Sizes = () => (
  <div className="space-y-4">
    <InputField size="sm" label="Small" placeholder="Small input" />
    <InputField size="md" label="Medium" placeholder="Medium input (default)" />
    <InputField size="lg" label="Large" placeholder="Large input" />
  </div>
);

// States showcase - demonstrates all state options
export const States = () => (
  <div className="space-y-4">
    <InputField label="Normal" placeholder="Normal state" />
    <InputField label="Disabled" placeholder="Disabled state" disabled />
    <InputField label="Loading" placeholder="Loading state" loading />
    <InputField 
      label="Error" 
      placeholder="Error state" 
      invalid={true}
      errorMessage="This field is required" 
    />
  </div>
);

// Password field - demonstrates password toggle optional feature
export const WithPassword = Template.bind({});
WithPassword.args = {
  label: "Password",
  type: "password",
  placeholder: "Enter password",
  helperText: "Must be at least 8 characters",
};

// Clear button - demonstrates clear functionality optional feature
export const WithClearButton = Template.bind({});
WithClearButton.args = {
  label: "Search",
  placeholder: "Type to search...",
  clearable: true,
  value: "Sample text",
};

// Error state - demonstrates validation and error messaging
export const WithError = Template.bind({});
WithError.args = {
  label: "Email",
  placeholder: "Enter email",
  invalid: true,
  errorMessage: "Email is required",
};

// Accessibility demonstration - shows ARIA support and keyboard navigation
export const AccessibilityDemo = () => (
  <div className="space-y-6">
    <h3 className="text-lg font-semibold">Accessibility Features</h3>
    <div className="space-y-4">
      <InputField
        label="Required Field"
        placeholder="Tab to focus, type to fill"
        helperText="Supports keyboard navigation and screen readers"
        variant="outlined"
      />
      <InputField
        label="Error State"
        placeholder="ARIA error announcements"
        invalid={true}
        errorMessage="This field has validation errors"
        variant="outlined"
      />
      <InputField
        label="Disabled Field"
        placeholder="Cannot be focused"
        disabled={true}
        helperText="Properly excluded from tab order"
        variant="outlined"
      />
    </div>
  </div>
);

// Responsive design demonstration - shows size adaptation across screen sizes
export const ResponsiveDemo = () => (
  <div className="space-y-6">
    <h3 className="text-lg font-semibold">Responsive Design</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <InputField size="sm" label="Small" placeholder="Mobile screens" />
      <InputField size="md" label="Medium" placeholder="Tablet screens" />
      <InputField size="lg" label="Large" placeholder="Desktop screens" />
    </div>
  </div>
);

// Theme support demonstration - shows dark mode compatibility
export const ThemeDemo = () => (
  <div className="space-y-6">
    <h3 className="text-lg font-semibold">Theme Support</h3>
    <p className="text-gray-600">Toggle your system dark mode to see theme changes</p>
    <div className="space-y-4">
      <InputField variant="filled" label="Filled" placeholder="Dark mode ready" />
      <InputField variant="outlined" label="Outlined" placeholder="Adaptive colors" />
      <InputField variant="ghost" label="Ghost" placeholder="Minimal theming" />
    </div>
  </div>
);
