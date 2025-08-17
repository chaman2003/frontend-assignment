import React, { useState, useMemo } from "react";

/**
 * DataTable Component - A reusable table to display structured data with basic functionalities
 * 
 * Component features:
 * - Display tabular data: Render rows and columns dynamically based on provided data
 * - Column sorting: Allow users to sort columns (ascending/descending)
 * - Row selection: Users can select one or multiple rows
 * - Loading state: Show a spinner or skeleton UI when data is loading
 * - Empty state: Show a friendly message when no data is available
 */

// Sort direction type for column sorting functionality
type SortDirection = 'asc' | 'desc' | null;

// Column interface with generic type T for type safety
export interface Column<T> {
  key: keyof T;                     // Property key from data object
  label: string;                    // Display name for column header
  sortable?: boolean;               // Whether this column can be sorted
}

// Props interface for the DataTable component
interface DataTableProps<T> {
  data: T[];                        // Array of data objects to display
  columns: Column<T>[];             // Column definitions for table structure
  loading?: boolean;                // Show loading state when data is being fetched
  selectable?: boolean;             // Enable row selection functionality
  onRowSelect?: (selectedRows: T[]) => void;  // Callback when row selection changes
}

export function DataTable<T>({ data, columns, loading, selectable, onRowSelect }: DataTableProps<T>) {
  // State for tracking selected rows
  const [selectedRows, setSelectedRows] = useState<T[]>([]);
  // State for column sorting
  const [sortKey, setSortKey] = useState<keyof T | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);

  // Sort data based on current sort state
  const sortedData = useMemo(() => {
    if (!sortKey || !sortDirection) return data;
    
    return [...data].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      
      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [data, sortKey, sortDirection]);

  // Handle column header click for sorting - cycles through asc -> desc -> none
  function handleSort(columnKey: keyof T) {
    if (sortKey === columnKey) {
      // Cycle through: asc -> desc -> null
      if (sortDirection === 'asc') {
        setSortDirection('desc');
      } else if (sortDirection === 'desc') {
        setSortKey(null);
        setSortDirection(null);
      }
    } else {
      setSortKey(columnKey);
      setSortDirection('asc');
    }
  }

  // Handle row click for selection
  function handleRowClick(row: T) {
    if (!selectable) return;
    
    let newSelected;
    if (selectedRows.includes(row)) {
      newSelected = selectedRows.filter(r => r !== row);
    } else {
      newSelected = [...selectedRows, row];
    }
    
    setSelectedRows(newSelected);
    if (onRowSelect) onRowSelect(newSelected);
  }

  // Get sort icon for column header based on current sort state
  function getSortIcon(columnKey: keyof T) {
    if (sortKey !== columnKey) return "↕️";
    if (sortDirection === 'asc') return "↑";
    if (sortDirection === 'desc') return "↓";
    return "↕️";
  }

  // Loading state: Show a spinner when data is loading
  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-gray-300 dark:border-gray-600 border-t-blue-500 dark:border-t-blue-400"></div>
        <span className="ml-2 dark:text-gray-200">Loading...</span>
      </div>
    );
  }

  // Empty state: Show a friendly message when no data is available
  if (data.length === 0) {
    return (
      <div className="text-center p-8 text-gray-500 dark:text-gray-400">
        <div className="text-4xl mb-2">📄</div>
        <div>No data found</div>
      </div>
    );
  }

  // Main table rendering with all features
  return (
    <div className="overflow-x-auto">
      {/* Table with responsive design and theme support */}
      <table className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-lg">
        <thead className="bg-gray-50 dark:bg-gray-700">
          <tr>
            {/* Column headers with sorting capability */}
            {columns.map(column => (
              <th 
                key={String(column.key)} 
                className={`p-3 text-left border-b border-gray-200 dark:border-gray-600 font-medium text-gray-700 dark:text-gray-200 ${
                  column.sortable !== false ? 'cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600' : ''
                }`}
                onClick={() => column.sortable !== false && handleSort(column.key)}
              >
                <div className="flex items-center justify-between">
                  {column.label}
                  {/* Sort indicator - visual feedback for sorting state */}
                  {column.sortable !== false && (
                    <span className="text-gray-400 dark:text-gray-500 ml-1">
                      {getSortIcon(column.key)}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {/* Data rows with selection and interaction capabilities */}
          {sortedData.map((row, index) => (
            <tr
              key={index}
              onClick={() => handleRowClick(row)}
              className={`hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                selectable ? 'cursor-pointer' : ''
              } ${
                selectedRows.includes(row) ? "bg-blue-50 dark:bg-blue-900 border-l-4 border-l-blue-500 dark:border-l-blue-400" : ""
              }`}
            >
              {/* Data cells - dynamically render based on column configuration */}
              {columns.map(column => (
                <td key={String(column.key)} className="p-3 border-b border-gray-200 dark:border-gray-600 dark:text-gray-200">
                  {(row as any)[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
