'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, CardTitle, Button, Input, Select } from '@/components/ui';
import { useAuthContext } from '@/components/auth';
import { grades } from '@/data/constants';
import { GradeLevel } from '@/types';
import { isValidEmail } from '@/utils/helpers';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuthContext();
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    parentName: '',
    email: '',
    password: '',
    confirmPassword: '',
    childName: '',
    childGradeLevel: '' as GradeLevel | '',
  });

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.parentName.trim()) {
      newErrors.parentName = 'Parent name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (!formData.childName.trim()) {
      newErrors.childName = "Child's name is required";
    }
    if (!formData.childGradeLevel) {
      newErrors.childGradeLevel = 'Please select a grade level';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);
    const result = await register({
      parentName: formData.parentName,
      email: formData.email,
      password: formData.password,
      childName: formData.childName,
      childGradeLevel: formData.childGradeLevel as GradeLevel,
    });

    if (result.success) {
      router.push('/dashboard');
    } else {
      setErrors({ email: result.error || 'Registration failed' });
    }
    setIsLoading(false);
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 gradient-hero">
      <Card className="w-full max-w-md animate-scale-in" padding="lg">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🎓</span>
          </div>
          <CardTitle className="text-2xl">Create Your Account</CardTitle>
          <p className="text-gray-500 mt-2">
            Join Alphabex and start your child's learning journey!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Parent/Guardian Name"
            placeholder="Your name"
            value={formData.parentName}
            onChange={(e) => handleChange('parentName', e.target.value)}
            error={errors.parentName}
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            error={errors.email}
          />

          <Input
            label="Password"
            type="password"
            placeholder="At least 6 characters"
            value={formData.password}
            onChange={(e) => handleChange('password', e.target.value)}
            error={errors.password}
          />

          <Input
            label="Confirm Password"
            type="password"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={(e) => handleChange('confirmPassword', e.target.value)}
            error={errors.confirmPassword}
          />

          <div className="border-t border-purple-100 pt-4 mt-4">
            <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
              <span>👶</span> Child's Information
            </h3>

            <div className="space-y-4">
              <Input
                label="Child's Name"
                placeholder="Your child's name"
                value={formData.childName}
                onChange={(e) => handleChange('childName', e.target.value)}
                error={errors.childName}
              />

              <Select
                label="Grade Level"
                placeholder="Select grade level"
                options={grades.map((g) => ({
                  value: g.id,
                  label: `${g.name} - ${g.description}`,
                }))}
                value={formData.childGradeLevel}
                onChange={(e) => handleChange('childGradeLevel', e.target.value)}
                error={errors.childGradeLevel}
              />
            </div>
          </div>

          <Button type="submit" className="w-full mt-6" isLoading={isLoading}>
            Create Account
          </Button>
        </form>

        <p className="text-center text-gray-500 mt-6">
          Already have an account?{' '}
          <Link href="/login" className="text-purple-600 font-semibold hover:text-purple-700">
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  );
}
