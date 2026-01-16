/**
 * CustomInput Component
 * Reusable input field component for Formik integration
 */

import React from 'react'

const CustomInput = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  onBlur,
  error,
  touched,
  placeholder,
  disabled = false,
  required = false,
}) => {
  return (
    <div className='input-group'>
      {label && (
        <label htmlFor={name}>
          {label}
          {required && <span className='required'>*</span>}
        </label>
      )}
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        disabled={disabled}
        className={`input-field ${touched && error ? 'input-error' : ''}`}
      />
      {touched && error && <span className='error-message'>{error}</span>}
    </div>
  )
}

export default CustomInput
