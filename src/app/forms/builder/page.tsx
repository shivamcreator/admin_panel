'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  PlusIcon,
  DocumentTextIcon,
  EnvelopeIcon,
  PhoneIcon,
  UserIcon,
  CheckCircleIcon,
  EyeIcon,
  CodeBracketIcon,
  TrashIcon,
  PencilIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ListBulletIcon,
  CalendarDaysIcon,
} from '@heroicons/react/24/outline'

interface FormField {
  id: string
  type: string
  label: string
  placeholder: string
  required: boolean
  options?: string[]
}

interface FormSettings {
  title: string
  description: string
  submitButtonText: string
  theme: string
  primaryColor: string
  emailNotifications: boolean
  slackNotifications: boolean
  smsNotifications: boolean
}

const formElements = [
  { id: 'text', name: 'Text Input', icon: DocumentTextIcon, description: 'Single line text field' },
  { id: 'email', name: 'Email', icon: EnvelopeIcon, description: 'Email address input' },
  { id: 'phone', name: 'Phone', icon: PhoneIcon, description: 'Phone number input' },
  { id: 'textarea', name: 'Textarea', icon: DocumentTextIcon, description: 'Multi-line text field' },
  { id: 'select', name: 'Dropdown', icon: ListBulletIcon, description: 'Select from options' },
  { id: 'checkbox', name: 'Checkbox', icon: CheckCircleIcon, description: 'Multiple choice options' },
  { id: 'radio', name: 'Radio Button', icon: CheckCircleIcon, description: 'Single choice options' },
  { id: 'date', name: 'Date', icon: CalendarDaysIcon, description: 'Date picker' },
]

export default function FormBuilder() {
  const [fields, setFields] = useState<FormField[]>([
    { id: '1', type: 'text', label: 'Full Name', placeholder: 'Enter your full name', required: true },
    { id: '2', type: 'email', label: 'Email Address', placeholder: 'Enter your email', required: true },
    { id: '3', type: 'phone', label: 'Phone Number', placeholder: 'Enter your phone number', required: false },
  ])

  const [settings, setSettings] = useState<FormSettings>({
    title: 'Contact Form',
    description: 'Please fill out this form to get in touch with us.',
    submitButtonText: 'Submit Form',
    theme: 'default',
    primaryColor: '#3B82F6',
    emailNotifications: true,
    slackNotifications: false,
    smsNotifications: false,
  })

  const [selectedField, setSelectedField] = useState<string | null>(null)
  const [showPreview, setShowPreview] = useState(false)

  const addField = (type: string) => {
    const newField: FormField = {
      id: Date.now().toString(),
      type,
      label: `New ${type} Field`,
      placeholder: `Enter ${type}`,
      required: false,
      options: type === 'select' || type === 'radio' || type === 'checkbox' ? ['Option 1', 'Option 2'] : undefined,
    }
    setFields([...fields, newField])
    setSelectedField(newField.id)
  }

  const updateField = (id: string, updates: Partial<FormField>) => {
    setFields(fields.map(field => 
      field.id === id ? { ...field, ...updates } : field
    ))
  }

  const deleteField = (id: string) => {
    setFields(fields.filter(field => field.id !== id))
    if (selectedField === id) {
      setSelectedField(null)
    }
  }

  const moveField = (id: string, direction: 'up' | 'down') => {
    const index = fields.findIndex(field => field.id === id)
    if (index === -1) return

    const newFields = [...fields]
    if (direction === 'up' && index > 0) {
      [newFields[index], newFields[index - 1]] = [newFields[index - 1], newFields[index]]
    } else if (direction === 'down' && index < fields.length - 1) {
      [newFields[index], newFields[index + 1]] = [newFields[index + 1], newFields[index]]
    }
    setFields(newFields)
  }

  const renderFormField = (field: FormField) => {
    const baseClasses = "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    
    switch (field.type) {
      case 'textarea':
        return (
          <textarea
            rows={4}
            className={baseClasses}
            placeholder={field.placeholder}
          />
        )
      case 'select':
        return (
          <select className={baseClasses}>
            <option value="">Select an option</option>
            {field.options?.map((option, index) => (
              <option key={index} value={option}>{option}</option>
            ))}
          </select>
        )
      case 'checkbox':
        return (
          <div className="space-y-2">
            {field.options?.map((option, index) => (
              <label key={index} className="flex items-center">
                <input type="checkbox" className="rounded border-gray-300 text-blue-600 mr-2" />
                <span className="text-sm text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        )
      case 'radio':
        return (
          <div className="space-y-2">
            {field.options?.map((option, index) => (
              <label key={index} className="flex items-center">
                <input type="radio" name={`radio-${field.id}`} className="text-blue-600 mr-2" />
                <span className="text-sm text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        )
      case 'date':
        return (
          <input
            type="date"
            className={baseClasses}
          />
        )
      default:
        return (
          <input
            type={field.type}
            className={baseClasses}
            placeholder={field.placeholder}
          />
        )
    }
  }

  const selectedFieldData = selectedField ? fields.find(f => f.id === selectedField) : null

  if (showPreview) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">Form Preview</h1>
            <Button onClick={() => setShowPreview(false)}>
              <PencilIcon className="h-4 w-4 mr-2" />
              Edit Form
            </Button>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{settings.title}</h2>
                  <p className="text-gray-600">{settings.description}</p>
                </div>
                
                <form className="space-y-6">
                  {fields.map((field) => (
                    <div key={field.id}>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {field.label}
                        {field.required && <span className="text-red-500 ml-1">*</span>}
                      </label>
                      {renderFormField(field)}
                    </div>
                  ))}
                  
                  <Button 
                    type="submit" 
                    className="w-full"
                    style={{ backgroundColor: settings.primaryColor }}
                  >
                    {settings.submitButtonText}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Form Builder</h1>
            <p className="mt-2 text-gray-600">
              Create custom forms with drag-and-drop interface.
            </p>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline" onClick={() => setShowPreview(true)}>
              <EyeIcon className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button>
              <PlusIcon className="h-4 w-4 mr-2" />
              Save Form
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Form Elements Sidebar */}
          <Card>
            <CardHeader>
              <CardTitle>Form Elements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {formElements.map((element) => {
                  const Icon = element.icon
                  return (
                    <div
                      key={element.id}
                      className="p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors"
                      onClick={() => addField(element.id)}
                    >
                      <div className="flex items-center space-x-2">
                        <Icon className="h-5 w-5 text-gray-600" />
                        <div>
                          <div className="font-medium text-gray-900 text-sm">{element.name}</div>
                          <div className="text-xs text-gray-500">{element.description}</div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Form Builder Canvas */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Form Canvas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="min-h-96 border-2 border-dashed border-gray-300 rounded-lg p-6">
                  <div className="space-y-6">
                    {/* Form Header */}
                    <div className="text-center pb-6 border-b border-gray-200">
                      <input
                        type="text"
                        className="text-2xl font-bold text-gray-900 bg-transparent border-none outline-none text-center w-full"
                        placeholder="Form Title"
                        value={settings.title}
                        onChange={(e) => setSettings({...settings, title: e.target.value})}
                      />
                      <textarea
                        className="mt-2 text-gray-600 bg-transparent border-none outline-none resize-none text-center w-full"
                        placeholder="Form description..."
                        rows={2}
                        value={settings.description}
                        onChange={(e) => setSettings({...settings, description: e.target.value})}
                      />
                    </div>

                    {/* Form Fields */}
                    <div className="space-y-4">
                      {fields.map((field, index) => (
                        <div 
                          key={field.id} 
                          className={`group relative border-2 rounded-lg p-4 transition-colors ${
                            selectedField === field.id 
                              ? 'border-blue-500 bg-blue-50' 
                              : 'border-transparent hover:border-gray-300'
                          }`}
                          onClick={() => setSelectedField(field.id)}
                        >
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            {field.label}
                            {field.required && <span className="text-red-500 ml-1">*</span>}
                          </label>
                          {renderFormField(field)}
                          
                          {/* Field Actions */}
                          <div className="absolute top-2 right-2 hidden group-hover:flex space-x-1 bg-white border border-gray-300 rounded-md p-1 shadow-lg">
                            <button 
                              className="p-1 hover:bg-gray-100 rounded"
                              onClick={(e) => {
                                e.stopPropagation()
                                moveField(field.id, 'up')
                              }}
                              disabled={index === 0}
                            >
                              <ArrowUpIcon className="h-4 w-4 text-gray-500" />
                            </button>
                            <button 
                              className="p-1 hover:bg-gray-100 rounded"
                              onClick={(e) => {
                                e.stopPropagation()
                                moveField(field.id, 'down')
                              }}
                              disabled={index === fields.length - 1}
                            >
                              <ArrowDownIcon className="h-4 w-4 text-gray-500" />
                            </button>
                            <button 
                              className="p-1 hover:bg-gray-100 rounded"
                              onClick={(e) => {
                                e.stopPropagation()
                                deleteField(field.id)
                              }}
                            >
                              <TrashIcon className="h-4 w-4 text-red-500" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Add Field Zone */}
                    <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center hover:border-blue-500 hover:bg-blue-50 transition-colors">
                      <PlusIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500">Click on elements from the left panel to add them here</p>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4">
                      <Button 
                        className="w-full" 
                        style={{ backgroundColor: settings.primaryColor }}
                      >
                        {settings.submitButtonText}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Field Properties & Settings */}
          <Card>
            <CardHeader>
              <CardTitle>{selectedFieldData ? 'Field Properties' : 'Form Settings'}</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedFieldData ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Field Label</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
                      value={selectedFieldData.label}
                      onChange={(e) => updateField(selectedField!, { label: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Placeholder</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
                      value={selectedFieldData.placeholder}
                      onChange={(e) => updateField(selectedField!, { placeholder: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        className="rounded border-gray-300 text-blue-600 mr-2"
                        checked={selectedFieldData.required}
                        onChange={(e) => updateField(selectedField!, { required: e.target.checked })}
                      />
                      <span className="text-sm text-gray-700">Required field</span>
                    </label>
                  </div>
                  
                  {(selectedFieldData.type === 'select' || selectedFieldData.type === 'radio' || selectedFieldData.type === 'checkbox') && (
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Options</label>
                      <div className="space-y-2">
                        {selectedFieldData.options?.map((option, index) => (
                          <div key={index} className="flex space-x-2">
                            <input
                              type="text"
                              className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md"
                              value={option}
                              onChange={(e) => {
                                const newOptions = [...(selectedFieldData.options || [])]
                                newOptions[index] = e.target.value
                                updateField(selectedField!, { options: newOptions })
                              }}
                            />
                            <button
                              className="p-2 text-red-500 hover:bg-red-50 rounded-md"
                              onClick={() => {
                                const newOptions = selectedFieldData.options?.filter((_, i) => i !== index)
                                updateField(selectedField!, { options: newOptions })
                              }}
                            >
                              <TrashIcon className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            const newOptions = [...(selectedFieldData.options || []), `Option ${(selectedFieldData.options?.length || 0) + 1}`]
                            updateField(selectedField!, { options: newOptions })
                          }}
                        >
                          Add Option
                        </Button>
                      </div>
                    </div>
                  )}
                  
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => setSelectedField(null)}
                  >
                    Done Editing
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* General Settings */}
                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">General</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm text-gray-700 mb-1">Submit Button Text</label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
                          value={settings.submitButtonText}
                          onChange={(e) => setSettings({...settings, submitButtonText: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Notification Settings */}
                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">Notifications</h3>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input 
                          type="checkbox" 
                          className="rounded border-gray-300 text-blue-600 mr-2"
                          checked={settings.emailNotifications}
                          onChange={(e) => setSettings({...settings, emailNotifications: e.target.checked})}
                        />
                        <span className="text-sm text-gray-700">Email notifications</span>
                      </label>
                      <label className="flex items-center">
                        <input 
                          type="checkbox" 
                          className="rounded border-gray-300 text-blue-600 mr-2"
                          checked={settings.slackNotifications}
                          onChange={(e) => setSettings({...settings, slackNotifications: e.target.checked})}
                        />
                        <span className="text-sm text-gray-700">Slack notifications</span>
                      </label>
                      <label className="flex items-center">
                        <input 
                          type="checkbox" 
                          className="rounded border-gray-300 text-blue-600 mr-2"
                          checked={settings.smsNotifications}
                          onChange={(e) => setSettings({...settings, smsNotifications: e.target.checked})}
                        />
                        <span className="text-sm text-gray-700">SMS notifications</span>
                      </label>
                    </div>
                  </div>

                  {/* Actions */}
                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">Actions</h3>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full text-sm">
                        <CodeBracketIcon className="h-4 w-4 mr-2" />
                        Get Embed Code
                      </Button>
                      <Button variant="outline" className="w-full text-sm">
                        <DocumentTextIcon className="h-4 w-4 mr-2" />
                        Export Form
                      </Button>
                    </div>
                  </div>

                  {/* Styling Options */}
                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">Styling</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm text-gray-700 mb-1">Theme</label>
                        <select 
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
                          value={settings.theme}
                          onChange={(e) => setSettings({...settings, theme: e.target.value})}
                        >
                          <option value="default">Default</option>
                          <option value="minimal">Minimal</option>
                          <option value="professional">Professional</option>
                          <option value="creative">Creative</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm text-gray-700 mb-1">Primary Color</label>
                        <input
                          type="color"
                          className="w-full h-10 border border-gray-300 rounded-md"
                          value={settings.primaryColor}
                          onChange={(e) => setSettings({...settings, primaryColor: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
