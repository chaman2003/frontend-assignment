/**
 * Tailwind CSS Configuration
 * 
 * Configured for React component styling:
 * - Dark mode support with class strategy
 * - Custom color palette for components
 * - Content scanning for all source files
 * - Extended theme for InputField and DataTable styling
 */

module.exports = {
  // Content paths - scans all source files for Tailwind classes
  content: ["./src/**/*.{js,ts,jsx,tsx}", "./public/index.html"],
  
  // Dark mode configuration
  darkMode: 'class', // Enable dark mode with class strategy
  
  // Theme customization for component styling
  theme: { 
    extend: {
      colors: {
        // Custom primary colors for better component theming
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        }
      }
    }
  },
  plugins: [],
};
