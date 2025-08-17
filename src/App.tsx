import React, { useState, useEffect } from "react";
import { InputField } from "./components/InputField/InputField";
import { DataTable } from "./components/DataTable/DataTable";
import { InfoPopup } from "./components/InfoPopup/InfoPopup";

/**
 * Demo Application - Showcases both InputField and DataTable components
 * 
 * Demonstrates comprehensive requirements:
 * - InputField: All variants, sizes, states, and optional features
 * - DataTable: Sorting, selection, loading, empty states
 * - Real-world usage patterns and component integration
 */

// Sample data for DataTable demonstration
const initialUsers = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", age: 28, role: "Developer" },
  { id: 2, name: "Bob Smith", email: "bob@example.com", age: 35, role: "Designer" },
  { id: 3, name: "Charlie Brown", email: "charlie@example.com", age: 31, role: "Manager" },
  { id: 4, name: "Diana Prince", email: "diana@example.com", age: 29, role: "Developer" },
  { id: 5, name: "Eve Wilson", email: "eve@example.com", age: 26, role: "Designer" },
];

// Column configuration for DataTable - demonstrates sortable columns
const columns = [
  { key: "id" as const, label: "ID", sortable: true },
  { key: "name" as const, label: "Name", sortable: true },
  { key: "email" as const, label: "Email", sortable: true },
  { key: "age" as const, label: "Age", sortable: true },
  { key: "role" as const, label: "Role", sortable: true },
];

export default function App() {
  // Theme state management
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // Info popup state management
  const [isInfoPopupOpen, setIsInfoPopupOpen] = useState(true);
  
  // State for InputField demonstrations - shows controlled component usage
  const [searchText, setSearchText] = useState("");
  const [password, setPassword] = useState("");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Data management for DataTable
  const [users, setUsers] = useState(initialUsers);
  
  // Form state for adding new users
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    age: "",
    role: ""
  });

  // Apply theme to document
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Filter users based on search text - demonstrates data filtering
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchText.toLowerCase()) ||
    user.email.toLowerCase().includes(searchText.toLowerCase())
  );

  // Loading state demonstration for DataTable
  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  // Theme toggle function
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Clear all inputs function
  const clearAllInputs = () => {
    setSearchText("");
    setPassword("");
    setNewUser({
      name: "",
      email: "",
      age: "",
      role: ""
    });
  };

  // Add new user to the table
  const addNewUser = () => {
    if (newUser.name && newUser.email && newUser.age && newUser.role) {
      const newId = Math.max(...users.map(u => u.id)) + 1;
      const userToAdd = {
        id: newId,
        name: newUser.name,
        email: newUser.email,
        age: parseInt(newUser.age),
        role: newUser.role
      };
      setUsers([...users, userToAdd]);
      setNewUser({ name: "", email: "", age: "", role: "" });
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen transition-colors duration-300">
      <div className="p-6 max-w-6xl mx-auto space-y-8">
        {/* Header section with control buttons */}
        <div className="text-center">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100">🎯 React Component Library</h1>
            
            {/* Control Buttons */}
            <div className="flex gap-3">
              {/* Info Button */}
              <button
                onClick={() => setIsInfoPopupOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium"
              >
                ℹ️ <span>Project Info</span>
              </button>
              
              {/* Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                className="flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                {isDarkMode ? (
                  <>
                    ☀️ <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    🌙 <span>Dark Mode</span>
                  </>
                )}
              </button>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400">Welcome</p>
        </div>
        
        {/* InputField demonstrations grid - showcases variants, sizes, and features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Basic InputField variants column */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">🎨 Input Variants</h2>
            
            <InputField
              label="Filled Variant"
              placeholder="Type something..."
              variant="filled"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            
            <InputField
              label="Outlined Variant"
              placeholder="Search users..."
              variant="outlined"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            
            <InputField
              label="Ghost Variant"
              placeholder="Minimalist input"
              variant="ghost"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>

          {/* Size variations column */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">📏 Input Sizes</h2>
            
            <InputField
              label="Small Size"
              placeholder="Small input field"
              size="sm"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            
            <InputField
              label="Medium Size (Default)"
              placeholder="Medium input field"
              size="md"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            
            <InputField
              label="Large Size"
              placeholder="Large input field"
              size="lg"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>

          {/* States and special features column */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">⚡ States & Features</h2>
            
            <InputField
              label="Password Field"
              placeholder="Enter password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              helperText="Password should be at least 8 characters"
            />
            
            <InputField
              label="Disabled State"
              placeholder="Cannot edit this"
              disabled={true}
              value="Disabled input"
              onChange={() => {}}
            />
            
            <InputField
              label="Error State"
              placeholder="Invalid input"
              errorMessage="This field is required"
              value=""
              onChange={() => {}}
            />
            
            <div className="pt-2">
              <button
                onClick={clearAllInputs}
                className="w-full px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
              >
                🗑️ Clear All Fields
              </button>
            </div>
          </div>
        </div>

        {/* DataTable demonstration section */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">📊 DataTable Demo</h2>
            <div className="flex gap-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Found: {filteredUsers.length} users
              </span>
              <button
                onClick={handleRefresh}
                className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
              >
                🔄 Refresh
              </button>
            </div>
          </div>
          
          {/* Add new user form */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <InputField
              label="Name"
              placeholder="Enter name"
              value={newUser.name}
              onChange={(e) => setNewUser({...newUser, name: e.target.value})}
              size="sm"
            />
            <InputField
              label="Email"
              placeholder="Enter email"
              value={newUser.email}
              onChange={(e) => setNewUser({...newUser, email: e.target.value})}
              size="sm"
            />
            <InputField
              label="Age"
              placeholder="Enter age"
              value={newUser.age}
              onChange={(e) => setNewUser({...newUser, age: e.target.value})}
              size="sm"
            />
            <InputField
              label="Role"
              placeholder="Enter role"
              value={newUser.role}
              onChange={(e) => setNewUser({...newUser, role: e.target.value})}
              size="sm"
            />
            <div className="flex items-end">
              <button
                onClick={addNewUser}
                className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                ➕ Add User
              </button>
            </div>
          </div>
          
          {/* DataTable with all features */}
          <DataTable
            data={filteredUsers}
            columns={columns}
            selectable={true}
            loading={loading}
            onRowSelect={setSelectedUsers}
          />
          
          {/* Selection summary */}
          {selectedUsers.length > 0 && (
            <div className="p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
              <div className="flex items-center justify-between">
                <strong className="text-blue-800 dark:text-blue-200">Selected Users:</strong>
                <span className="ml-2 text-blue-600 dark:text-blue-300">
                  {selectedUsers.map(user => user.name).join(", ")}
                </span>
              </div>
              <div className="text-sm text-blue-500 dark:text-blue-400">
                {selectedUsers.length} of {filteredUsers.length} selected
              </div>
            </div>
          )}
        </div>

        {/* Features showcase - visual summary of all features implemented */}
        <div className="text-center pt-8 border-t border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">🚀 Features Showcase</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
            
            {/* InputField variants showcase */}
            <div className="p-3 bg-green-50 dark:bg-green-900 rounded">
              <div className="font-medium text-green-800 dark:text-green-200">✅ Variants</div>
              <div className="text-green-600 dark:text-green-300">Filled, Outlined, Ghost</div>
            </div>
            
            {/* InputField sizes showcase */}
            <div className="p-3 bg-blue-50 dark:bg-blue-900 rounded">
              <div className="font-medium text-blue-800 dark:text-blue-200">📏 Sizes</div>
              <div className="text-blue-600 dark:text-blue-300">Small, Medium, Large</div>
            </div>
            
            {/* DataTable sorting showcase */}
            <div className="p-3 bg-purple-50 dark:bg-purple-900 rounded">
              <div className="font-medium text-purple-800 dark:text-purple-200">🔄 Sorting</div>
              <div className="text-purple-600 dark:text-purple-300">Click column headers</div>
            </div>
            
            {/* Interactive features showcase */}
            <div className="p-3 bg-orange-50 dark:bg-orange-900 rounded">
              <div className="font-medium text-orange-800 dark:text-orange-200">⚡ Interactive</div>
              <div className="text-orange-600 dark:text-orange-300">Loading, Selection, Clear</div>
            </div>
            
            {/* Theme toggle showcase */}
            <div className="p-3 bg-indigo-50 dark:bg-indigo-900 rounded">
              <div className="font-medium text-indigo-800 dark:text-indigo-200">🌙 Theme</div>
              <div className="text-indigo-600 dark:text-indigo-300">Light & Dark Mode</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Info Popup */}
      <InfoPopup 
        isOpen={isInfoPopupOpen} 
        onClose={() => setIsInfoPopupOpen(false)} 
      />
    </div>
  );
}
