import { z } from 'zod';

export const addressSchema = z.object({
  id: z.string().optional(),
  type: z.enum(['home', 'work', 'other']),
  street: z.string().min(1, 'Street is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  zipCode: z.string().min(1, 'Zip code is required'),
  country: z.string().min(1, 'Country is required'),
  isDefault: z.boolean().default(false),
});

export const userFormSchema = z.object({
  // Basic Information
  firstName: z.string().min(1, 'First name is required').max(50),
  lastName: z.string().min(1, 'Last name is required').max(50),
  email: z.string().email('Invalid email address'),
  phone: z
    .string()
    .optional()
    .refine((val) => !val || /^\+?[\d\s\-()]{10,}$/.test(val), {
      message: 'Invalid phone number',
    }),
  dateOfBirth: z
    .string()
    .optional()
    .refine((val) => !val || !isNaN(Date.parse(val)), {
      message: 'Invalid date',
    }),

  // Bio and Description
  bio: z
    .string()
    .max(500, 'Bio must be less than 500 characters')
    .optional(),
  about: z
    .string()
    .max(1000, 'About must be less than 1000 characters')
    .optional(),

  // Preferences
  newsletter: z.boolean().default(false),
  notifications: z.boolean().default(true),
  dataSharing: z.boolean().default(false),
  theme: z.enum(['light', 'dark', 'system']).default('system'),
  language: z.string().default('en'),
  skills: z.array(z.string()).default([]),

  // Addresses (Dynamic)
  addresses: z.array(addressSchema).min(1, 'At least one address is required'),

  // Files
  avatar: z.instanceof(File).optional().nullable(),
  resume: z.instanceof(File).optional().nullable(),
});

export type UserFormSchema = z.infer<typeof userFormSchema>;
export type AddressSchema = z.infer<typeof addressSchema>;
