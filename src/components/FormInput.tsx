import { InputHTMLAttributes } from 'react'

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label: string
  error?: string
  textarea?: boolean
}

export default function FormInput({ 
  label, 
  error, 
  textarea = false,
  className = '',
  ...props 
}: FormInputProps) {
  const inputStyles = `w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all ${
    error ? 'border-red-500' : 'border-gray-300'
  }`

  return (
    <div className="mb-4">
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label}
      </label>
      {textarea ? (
        <textarea
          className={`${inputStyles} ${className}`}
          rows={4}
          {...(props as InputHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          className={`${inputStyles} ${className}`}
          {...(props as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}
