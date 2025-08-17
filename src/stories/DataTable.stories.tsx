import React, { useState } from "react";
import { DataTable, Column } from "../components/DataTable/DataTable";

/**
 * DataTable Storybook Stories
 * 
 * Comprehensive documentation showcasing all component features:
 * - Column sorting with sortable property
 * - Row selection with controlled state
 * - Loading and empty states handling
 * - Generic TypeScript support
 * - Theme support and accessibility
 * - Real-world usage patterns
 */

export default {
  title: "Components/DataTable",
  component: DataTable,
  parameters: {
    docs: {
      description: {
        component: 'A powerful data table component with sorting, row selection, loading states, and responsive design with TypeScript generics.',
      },
    },
  },
  // ArgTypes configuration for component interface
  argTypes: {
    loading: {
      control: 'boolean',
      description: 'Shows loading state',
    },
    canSelect: {
      control: 'boolean',
      description: 'Enables row selection',
    },
  },
};

// Sample data for demonstrations - represents typical user entity
const sampleUsers = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", age: 28, role: "Developer" },
  { id: 2, name: "Bob Smith", email: "bob@example.com", age: 35, role: "Designer" },
  { id: 3, name: "Charlie Brown", email: "charlie@example.com", age: 31, role: "Manager" },
  { id: 4, name: "Diana Prince", email: "diana@example.com", age: 29, role: "Developer" },
  { id: 5, name: "Eve Wilson", email: "eve@example.com", age: 26, role: "Designer" },
];

// Basic column configuration - minimal setup
const basicColumns: Column<typeof sampleUsers[0]>[] = [
  { key: "id", label: "ID" },
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
];

// Full column configuration - complete data display
const fullColumns: Column<typeof sampleUsers[0]>[] = [
  { key: "id", label: "ID" },
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "age", label: "Age" },
  { key: "role", label: "Role" },
];

// Sortable columns configuration - demonstrates sorting feature
const sortableColumns: Column<typeof sampleUsers[0]>[] = [
  { key: "id", label: "ID", sortable: true },
  { key: "name", label: "Name", sortable: true },
  { key: "email", label: "Email", sortable: true },
  { key: "age", label: "Age", sortable: true },
  { key: "role", label: "Role", sortable: false }, // Example of non-sortable column
];

// Default story - basic DataTable with selection
export function Default() {
  return (
    <DataTable 
      data={sampleUsers} 
      columns={basicColumns} 
      selectable={true}
    />
  );
}

// Sorting demonstration - shows sortable columns feature
export function WithSorting() {
  const [selectedRows, setSelectedRows] = useState([]);
  
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Sortable Data Table</h3>
      <p className="text-gray-600">Click column headers to sort. Role column is not sortable.</p>
      <DataTable 
        data={sampleUsers} 
        columns={sortableColumns}
        selectable={true}
        onRowSelect={setSelectedRows}
      />
      {selectedRows.length > 0 && (
        <div className="p-3 bg-blue-50 border border-blue-200 rounded">
          <strong>Selected:</strong> {selectedRows.length} row(s)
        </div>
      )}
    </div>
  );
}

// States demonstration - shows loading and empty states
export function States() {
  return (
    <div className="space-y-8">
      {/* Normal state */}
      <div>
        <h3 className="text-lg font-semibold mb-2">Normal State</h3>
        <DataTable data={sampleUsers} columns={fullColumns} />
      </div>
      
      {/* Loading state */}
      <div>
        <h3 className="text-lg font-semibold mb-2">Loading State</h3>
        <DataTable data={sampleUsers} columns={fullColumns} loading={true} />
      </div>
      
      {/* Empty state */}
      <div>
        <h3 className="text-lg font-semibold mb-2">Empty State</h3>
        <DataTable data={[]} columns={fullColumns} />
      </div>
    </div>
  );
}

// Interactive example - demonstrates all features together
export function Interactive() {
  const [selectedRows, setSelectedRows] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };
  
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Interactive Example</h3>
        <button 
          onClick={handleRefresh}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Refresh Data
        </button>
      </div>
      
      {/* DataTable with all features */}
      <DataTable 
        data={sampleUsers} 
        columns={sortableColumns}
        loading={loading}           // Loading state
        selectable={true}          // Row selection
        onRowSelect={setSelectedRows}
      />
      
      {/* Selection feedback */}
      <div className="p-3 bg-gray-50 border rounded">
        <strong>Selection Info:</strong> {selectedRows.length} of {sampleUsers.length} rows selected
        {selectedRows.length > 0 && (
          <div className="mt-2 text-sm text-gray-600">
            Selected IDs: {selectedRows.map(row => row.id).join(', ')}
          </div>
        )}
      </div>
    </div>
  );
}

// Loading state showcase
export function Loading() {
  return (
    <DataTable 
      data={sampleUsers} 
      columns={basicColumns} 
      loading={true}
    />
  );
}

// Accessibility demonstration - shows ARIA support and keyboard navigation
export function AccessibilityDemo() {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Accessibility Features</h3>
      <div className="space-y-4">
        <p className="text-gray-600">
          • Table headers are properly associated with data cells<br/>
          • Keyboard navigation: Tab through selectable rows<br/>
          • Screen reader support with semantic HTML<br/>
          • Sort buttons are keyboard accessible<br/>
          • ARIA labels for interactive elements
        </p>
        <DataTable 
          data={sampleUsers.slice(0, 3)} 
          columns={sortableColumns}
          selectable={true}
        />
      </div>
    </div>
  );
}

// Responsive design demonstration - shows horizontal scroll behavior
export function ResponsiveDemo() {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Responsive Design</h3>
      <p className="text-gray-600">Table automatically scrolls horizontally on smaller screens</p>
      <DataTable 
        data={sampleUsers} 
        columns={fullColumns}
        selectable={true}
      />
    </div>
  );
}

// Theme support demonstration - shows dark mode compatibility
export function ThemeDemo() {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Theme Support</h3>
      <p className="text-gray-600">Toggle your system dark mode to see theme changes</p>
      <DataTable 
        data={sampleUsers} 
        columns={sortableColumns}
        selectable={true}
      />
    </div>
  );
}

// Best practices guide - development recommendations
export function BestPractices() {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Best Practices</h3>
      <div className="space-y-4">
        
        {/* Do's - recommended practices */}
        <div className="p-4 bg-green-50 border border-green-200 rounded">
          <h4 className="font-medium text-green-800 mb-2">✅ Do:</h4>
          <ul className="text-green-700 space-y-1">
            <li>• Use descriptive column labels</li>
            <li>• Provide loading states for async data</li>
            <li>• Handle empty states gracefully</li>
            <li>• Use TypeScript for type safety</li>
          </ul>
        </div>
        
        {/* Don'ts - practices to avoid */}
        <div className="p-4 bg-red-50 border border-red-200 rounded">
          <h4 className="font-medium text-red-800 mb-2">❌ Don't:</h4>
          <ul className="text-red-700 space-y-1">
            <li>• Put too many columns (causes horizontal scroll)</li>
            <li>• Make all columns sortable if not needed</li>
            <li>• Forget to handle loading and empty states</li>
            <li>• Use complex nested objects without flattening</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
