import React from 'react';

/**
 * InfoPopup Component - Comprehensive project information modal
 * 
 * Displays detailed information about:
 * - Project overview and features
 * - Component implementations
 * - Technical specifications
 * - Usage instructions
 */

interface InfoPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InfoPopup: React.FC<InfoPopupProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              🚀 React UI Component Library
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl font-bold"
            >
              ×
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Project Overview */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              📋 Project Overview
            </h3>
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 space-y-3">
              <p className="text-gray-700 dark:text-gray-300">
                <strong>Purpose:</strong> Professional React component library featuring InputField and DataTable components
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                <strong>Framework:</strong> React 18.2.0 with TypeScript 4.9.5
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                <strong>Styling:</strong> TailwindCSS 3.3.3 with dark mode support
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                <strong>Documentation:</strong> Storybook 9.1.2 with interactive examples
              </p>
            </div>
          </section>

          {/* InputField Component */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              🎯 InputField Component Features
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Variants</h4>
                <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                  <li>• <strong>Filled:</strong> Solid background style</li>
                  <li>• <strong>Outlined:</strong> Border-only style</li>
                  <li>• <strong>Ghost:</strong> Minimal transparent style</li>
                </ul>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                <h4 className="font-semibold text-green-900 dark:text-green-300 mb-2">Sizes</h4>
                <ul className="text-sm text-green-800 dark:text-green-200 space-y-1">
                  <li>• <strong>Small (sm):</strong> Compact for dense layouts</li>
                  <li>• <strong>Medium (md):</strong> Standard size</li>
                  <li>• <strong>Large (lg):</strong> Prominent for key inputs</li>
                </ul>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">States</h4>
                <ul className="text-sm text-purple-800 dark:text-purple-200 space-y-1">
                  <li>• <strong>Default:</strong> Normal interactive state</li>
                  <li>• <strong>Disabled:</strong> Non-interactive state</li>
                  <li>• <strong>Error:</strong> Validation error state</li>
                  <li>• <strong>Loading:</strong> Processing state with spinner</li>
                </ul>
              </div>
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
                <h4 className="font-semibold text-orange-900 dark:text-orange-300 mb-2">Optional Features</h4>
                <ul className="text-sm text-orange-800 dark:text-orange-200 space-y-1">
                  <li>• <strong>Clear Button:</strong> One-click input clearing</li>
                  <li>• <strong>Password Toggle:</strong> Show/hide password</li>
                  <li>• <strong>Helper Text:</strong> Guidance and tips</li>
                  <li>• <strong>Error Messages:</strong> Validation feedback</li>
                </ul>
              </div>
            </div>
          </section>

          {/* DataTable Component */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              📊 DataTable Component Features
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-4">
                <h4 className="font-semibold text-indigo-900 dark:text-indigo-300 mb-2">Core Features</h4>
                <ul className="text-sm text-indigo-800 dark:text-indigo-200 space-y-1">
                  <li>• <strong>Generic TypeScript:</strong> Type-safe data handling</li>
                  <li>• <strong>Column Sorting:</strong> Click headers to sort</li>
                  <li>• <strong>Row Selection:</strong> Single and multi-select</li>
                  <li>• <strong>Responsive Design:</strong> Mobile-friendly layout</li>
                </ul>
              </div>
              <div className="bg-teal-50 dark:bg-teal-900/20 rounded-lg p-4">
                <h4 className="font-semibold text-teal-900 dark:text-teal-300 mb-2">States & UI</h4>
                <ul className="text-sm text-teal-800 dark:text-teal-200 space-y-1">
                  <li>• <strong>Loading State:</strong> Spinner during data fetch</li>
                  <li>• <strong>Empty State:</strong> Friendly no-data message</li>
                  <li>• <strong>Dark Mode:</strong> Full theme support</li>
                  <li>• <strong>Hover Effects:</strong> Interactive row highlighting</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Technical Specifications */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              ⚙️ Technical Specifications
            </h3>
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Dependencies</h4>
                  <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
                    <li>• React 18.2.0</li>
                    <li>• TypeScript 4.9.5</li>
                    <li>• TailwindCSS 3.3.3</li>
                    <li>• Storybook 9.1.2</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Build Tools</h4>
                  <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
                    <li>• Create React App 5.0.1</li>
                    <li>• PostCSS + Autoprefixer</li>
                    <li>• ESLint + Prettier</li>
                    <li>• Hot Module Replacement</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Usage Instructions */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              📖 Usage Instructions
            </h3>
            <div className="space-y-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Development Commands</h4>
                <div className="text-sm text-blue-800 dark:text-blue-200 space-y-2">
                  <div><code className="bg-blue-100 dark:bg-blue-800 px-2 py-1 rounded">npm start</code> - Start React development server</div>
                  <div><code className="bg-blue-100 dark:bg-blue-800 px-2 py-1 rounded">npm run storybook</code> - Launch Storybook documentation</div>
                  <div><code className="bg-blue-100 dark:bg-blue-800 px-2 py-1 rounded">npm run build</code> - Build production bundle</div>
                </div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                <h4 className="font-semibold text-green-900 dark:text-green-300 mb-2">Component Usage</h4>
                <div className="text-sm text-green-800 dark:text-green-200 space-y-2">
                  <div>• Import components from <code className="bg-green-100 dark:bg-green-800 px-2 py-1 rounded">./components/</code></div>
                  <div>• Use TypeScript interfaces for type safety</div>
                  <div>• Check Storybook for detailed examples and props</div>
                  <div>• Components support dark mode automatically</div>
                </div>
              </div>
            </div>
          </section>

          {/* Demo Features */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              🎮 Demo Application Features
            </h3>
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Interactive Elements</h4>
                  <ul className="text-sm text-purple-800 dark:text-purple-200 space-y-1">
                    <li>• Theme toggle (Light/Dark mode)</li>
                    <li>• Clear all inputs button</li>
                    <li>• Add new user form</li>
                    <li>• Real-time search functionality</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-pink-900 dark:text-pink-300 mb-2">Live Demonstrations</h4>
                  <ul className="text-sm text-pink-800 dark:text-pink-200 space-y-1">
                    <li>• All InputField variants and sizes</li>
                    <li>• DataTable sorting and selection</li>
                    <li>• Loading states and error handling</li>
                    <li>• Responsive design across devices</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* URLs and Links */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              🔗 Application URLs
            </h3>
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-700 dark:text-gray-300">React Development Server:</span>
                <a 
                  href="http://localhost:3000" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline font-mono"
                >
                  http://localhost:3000
                </a>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700 dark:text-gray-300">Storybook Documentation:</span>
                <a 
                  href="http://localhost:6006" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline font-mono"
                >
                  http://localhost:6006
                </a>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-6">
          <div className="flex justify-center">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
