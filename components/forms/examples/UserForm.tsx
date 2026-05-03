'use client';

import React, { useState } from 'react';
import { useForm } from '@tanstack/react-form';
import { zodValidator } from '@tanstack/zod-form-adapter';
import {
  TextInput,
  SelectInput,
  MultiSelectInput,
  CheckboxInput,
  SwitchInput,
  TextareaInput,
  DateInput,
  FileInput,
} from '../inputs';
import { useDynamicFields } from '../hooks';
import { userFormSchema, type UserFormSchema, type AddressSchema } from '../schemas';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';

interface UserFormProps {
  initialData?: Partial<UserFormSchema>;
  onSubmit: (data: UserFormSchema) => Promise<void>;
  isLoading?: boolean;
}

export function UserForm({
  initialData,
  onSubmit,
  isLoading = false,
}: UserFormProps) {
  const [expandedAddresses, setExpandedAddresses] = useState<Set<string>>(
    new Set()
  );
  const [submitError, setSubmitError] = useState('');

  const addressFields = useDynamicFields<AddressSchema & { id: string }>(
    initialData?.addresses?.map((a) => ({
      ...a,
      id: (a as any).id || Math.random().toString(),
    })) || [
      {
        id: Math.random().toString(),
        type: 'home',
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: '',
        isDefault: true,
      },
    ]
  );

  const form = useForm<UserFormSchema>({
    defaultValues: {
      firstName: initialData?.firstName || '',
      lastName: initialData?.lastName || '',
      email: initialData?.email || '',
      phone: initialData?.phone || '',
      dateOfBirth: initialData?.dateOfBirth || '',
      bio: initialData?.bio || '',
      about: initialData?.about || '',
      newsletter: initialData?.newsletter ?? false,
      notifications: initialData?.notifications ?? true,
      dataSharing: initialData?.dataSharing ?? false,
      theme: initialData?.theme || 'system',
      language: initialData?.language || 'en',
      skills: initialData?.skills || [],
      addresses: addressFields.fields as AddressSchema[],
      avatar: null,
      resume: null,
    },
    validatorAdapter: zodValidator(),
    onSubmit: async (values) => {
      try {
        setSubmitError('');
        await onSubmit({
          ...values,
          addresses: addressFields.fields as AddressSchema[],
        });
      } catch (error) {
        setSubmitError(
          error instanceof Error ? error.message : 'An error occurred'
        );
      }
    },
  });

  const skillsOptions = [
    { value: 'react', label: 'React' },
    { value: 'nodejs', label: 'Node.js' },
    { value: 'typescript', label: 'TypeScript' },
    { value: 'python', label: 'Python' },
    { value: 'figma', label: 'Figma' },
    { value: 'aws', label: 'AWS' },
  ];

  const toggleAddressExpanded = (id: string) => {
    const newSet = new Set(expandedAddresses);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setExpandedAddresses(newSet);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <div className="space-y-8">
        {submitError && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800 text-sm">
            {submitError}
          </div>
        )}

        {/* Basic Information Section */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-6 text-foreground">
            Basic Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <form.Field
              name="firstName"
              validators={{
                onChange: ({ value }) =>
                  !value ? 'First name is required' : undefined,
              }}
            >
              {(field) => (
                <TextInput
                  label="First Name"
                  placeholder="John"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e)}
                  onBlur={field.handleBlur}
                  error={field.state.meta.errors[0]}
                  required
                />
              )}
            </form.Field>

            <form.Field
              name="lastName"
              validators={{
                onChange: ({ value }) =>
                  !value ? 'Last name is required' : undefined,
              }}
            >
              {(field) => (
                <TextInput
                  label="Last Name"
                  placeholder="Doe"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e)}
                  onBlur={field.handleBlur}
                  error={field.state.meta.errors[0]}
                  required
                />
              )}
            </form.Field>

            <form.Field
              name="email"
              validators={{
                onChange: ({ value }) => {
                  if (!value) return 'Email is required';
                  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                    return 'Invalid email';
                  }
                },
              }}
            >
              {(field) => (
                <TextInput
                  label="Email"
                  type="email"
                  placeholder="john@example.com"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e)}
                  onBlur={field.handleBlur}
                  error={field.state.meta.errors[0]}
                  required
                />
              )}
            </form.Field>

            <form.Field name="phone">
              {(field) => (
                <TextInput
                  label="Phone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e)}
                  onBlur={field.handleBlur}
                  error={field.state.meta.errors[0]}
                />
              )}
            </form.Field>

            <form.Field name="dateOfBirth">
              {(field) => (
                <DateInput
                  label="Date of Birth"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e)}
                  onBlur={field.handleBlur}
                />
              )}
            </form.Field>

            <form.Field name="theme">
              {(field) => (
                <SelectInput
                  label="Theme Preference"
                  options={[
                    { value: 'light', label: 'Light' },
                    { value: 'dark', label: 'Dark' },
                    { value: 'system', label: 'System' },
                  ]}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e)}
                />
              )}
            </form.Field>
          </div>
        </Card>

        {/* Bio & About Section */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-6 text-foreground">
            About You
          </h3>
          <div className="space-y-6">
            <form.Field name="bio">
              {(field) => (
                <TextareaInput
                  label="Bio"
                  placeholder="Tell us about yourself in a few sentences..."
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e)}
                  onBlur={field.handleBlur}
                  rows={3}
                  showCharCount
                  maxLength={500}
                />
              )}
            </form.Field>

            <form.Field name="about">
              {(field) => (
                <TextareaInput
                  label="About"
                  placeholder="More detailed information about you..."
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e)}
                  onBlur={field.handleBlur}
                  rows={5}
                  showCharCount
                  maxLength={1000}
                />
              )}
            </form.Field>
          </div>
        </Card>

        {/* Skills & Preferences Section */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-6 text-foreground">
            Skills & Preferences
          </h3>
          <div className="space-y-6">
            <form.Field name="skills">
              {(field) => (
                <MultiSelectInput
                  label="Skills"
                  description="Select all skills that apply to you"
                  options={skillsOptions}
                  values={field.state.value}
                  onChange={(e) => field.handleChange(e)}
                />
              )}
            </form.Field>

            <form.Field name="language">
              {(field) => (
                <SelectInput
                  label="Preferred Language"
                  options={[
                    { value: 'en', label: 'English' },
                    { value: 'es', label: 'Spanish' },
                    { value: 'fr', label: 'French' },
                    { value: 'de', label: 'German' },
                  ]}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e)}
                />
              )}
            </form.Field>

            <div className="space-y-4">
              <form.Field name="notifications">
                {(field) => (
                  <SwitchInput
                    label="Email Notifications"
                    description="Receive email notifications about your account"
                    checked={field.state.value}
                    onChange={(e) => field.handleChange(e)}
                  />
                )}
              </form.Field>

              <form.Field name="newsletter">
                {(field) => (
                  <CheckboxInput
                    label="Subscribe to newsletter"
                    description="Get updates about new features and announcements"
                    checked={field.state.value}
                    onChange={(e) => field.handleChange(e)}
                  />
                )}
              </form.Field>

              <form.Field name="dataSharing">
                {(field) => (
                  <CheckboxInput
                    label="Allow data sharing"
                    description="Help us improve by sharing anonymous usage data"
                    checked={field.state.value}
                    onChange={(e) => field.handleChange(e)}
                  />
                )}
              </form.Field>
            </div>
          </div>
        </Card>

        {/* Dynamic Addresses Section */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Addresses</h3>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                addressFields.addField({
                  type: 'home',
                  street: '',
                  city: '',
                  state: '',
                  zipCode: '',
                  country: '',
                  isDefault: false,
                });
              }}
            >
              <Plus size={16} className="mr-2" />
              Add Address
            </Button>
          </div>

          <div className="space-y-4">
            {addressFields.fields.map((address, idx) => {
              const isExpanded = expandedAddresses.has(address.id);

              return (
                <div
                  key={address.id}
                  className="border rounded-lg overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleAddressExpanded(address.id)}
                    className="w-full px-4 py-3 flex items-center justify-between hover:bg-muted"
                  >
                    <div className="text-left">
                      <p className="font-medium text-foreground capitalize">
                        {address.type} Address
                      </p>
                      {address.street && (
                        <p className="text-sm text-muted-foreground">
                          {address.street}, {address.city}
                        </p>
                      )}
                    </div>
                    {isExpanded ? (
                      <ChevronUp size={20} />
                    ) : (
                      <ChevronDown size={20} />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="border-t p-4 bg-muted/30 space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <SelectInput
                          label="Address Type"
                          options={[
                            { value: 'home', label: 'Home' },
                            { value: 'work', label: 'Work' },
                            { value: 'other', label: 'Other' },
                          ]}
                          value={address.type}
                          onChange={(value) =>
                            addressFields.updateField(address.id, {
                              type: value as 'home' | 'work' | 'other',
                            })
                          }
                        />

                        <TextInput
                          label="Street"
                          placeholder="123 Main St"
                          value={address.street}
                          onChange={(value) =>
                            addressFields.updateField(address.id, { street: value })
                          }
                        />

                        <TextInput
                          label="City"
                          placeholder="New York"
                          value={address.city}
                          onChange={(value) =>
                            addressFields.updateField(address.id, { city: value })
                          }
                        />

                        <TextInput
                          label="State"
                          placeholder="NY"
                          value={address.state}
                          onChange={(value) =>
                            addressFields.updateField(address.id, { state: value })
                          }
                        />

                        <TextInput
                          label="Zip Code"
                          placeholder="10001"
                          value={address.zipCode}
                          onChange={(value) =>
                            addressFields.updateField(address.id, {
                              zipCode: value,
                            })
                          }
                        />

                        <TextInput
                          label="Country"
                          placeholder="USA"
                          value={address.country}
                          onChange={(value) =>
                            addressFields.updateField(address.id, {
                              country: value,
                            })
                          }
                        />
                      </div>

                      <CheckboxInput
                        label="Set as default address"
                        checked={address.isDefault}
                        onChange={(value) =>
                          addressFields.updateField(address.id, {
                            isDefault: value,
                          })
                        }
                      />

                      {addressFields.fields.length > 1 && (
                        <Button
                          type="button"
                          size="sm"
                          variant="destructive"
                          onClick={() => addressFields.removeField(address.id)}
                        >
                          <Trash2 size={16} className="mr-2" />
                          Delete Address
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Card>

        {/* File Uploads Section */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-6 text-foreground">
            Files
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <form.Field name="avatar">
              {(field) => (
                <FileInput
                  label="Profile Picture"
                  type="image"
                  value={field.state.value}
                  onChange={(files) =>
                    field.handleChange(Array.isArray(files) ? files[0] : files)
                  }
                />
              )}
            </form.Field>

            <form.Field name="resume">
              {(field) => (
                <FileInput
                  label="Resume/CV"
                  type="document"
                  value={field.state.value}
                  onChange={(files) =>
                    field.handleChange(Array.isArray(files) ? files[0] : files)
                  }
                />
              )}
            </form.Field>
          </div>
        </Card>

        {/* Submit Button */}
        <div className="flex gap-4">
          <Button
            type="submit"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            disabled={isLoading}
          >
            {isLoading ? 'Saving...' : 'Save Changes'}
          </Button>
          <Button type="button" variant="outline">
            Cancel
          </Button>
        </div>
      </div>
    </form>
  );
}
