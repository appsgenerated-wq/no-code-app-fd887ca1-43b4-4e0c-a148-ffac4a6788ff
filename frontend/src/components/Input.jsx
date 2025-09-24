import React from 'react';

const Input = ({ label, type = 'text', value, onChange, required = false, name, id }) => {
  return (
    <div>
      <label htmlFor={id || name} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="mt-1">
        <input
          id={id || name}
          name={name}
          type={type}
          required={required}
          value={value}
          onChange={onChange}
          className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
      </div>
    </div>
  );
};

export default Input;
