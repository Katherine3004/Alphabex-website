'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '@/components/auth';
import { Card, CardTitle, Button, Input, Select, Badge } from '@/components/ui';
import { SubjectCard } from '@/components/booking';
import { subjects, grades } from '@/data/constants';
import { GradeLevel, Subject } from '@/types';

export default function ProfilePage() {
  const router = useRouter();
  const { user, isLoading, isAuthenticated, updateProfile } = useAuthContext();

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    parentName: '',
    email: '',
    childName: '',
    childGradeLevel: '' as GradeLevel,
    preferredSubjects: [] as Subject[],
  });

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isLoading, isAuthenticated, router]);

  useEffect(() => {
    if (user) {
      setFormData({
        parentName: user.parentName,
        email: user.email,
        childName: user.child.name,
        childGradeLevel: user.child.gradeLevel,
        preferredSubjects: user.child.preferredSubjects,
      });
    }
  }, [user]);

  const handleSave = async () => {
    if (!user) return;

    setIsSaving(true);

    // Simulate save delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    updateProfile({
      parentName: formData.parentName,
      child: {
        name: formData.childName,
        gradeLevel: formData.childGradeLevel,
        preferredSubjects: formData.preferredSubjects,
      },
    });

    setIsSaving(false);
    setIsEditing(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleSubjectToggle = (subjectId: Subject) => {
    setFormData((prev) => ({
      ...prev,
      preferredSubjects: prev.preferredSubjects.includes(subjectId)
        ? prev.preferredSubjects.filter((s) => s !== subjectId)
        : [...prev.preferredSubjects, subjectId],
    }));
  };

  if (isLoading) {
    return (
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="min-h-[calc(100vh-200px)] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Profile Settings
            <span className="ml-2">⚙️</span>
          </h1>
          <p className="text-gray-600">
            Manage your account and your child's learning preferences
          </p>
        </div>

        {/* Success Message */}
        {showSuccess && (
          <div className="mb-6 p-4 bg-green-100 border-2 border-green-200 rounded-2xl flex items-center gap-3 animate-slide-up">
            <span className="text-2xl">✅</span>
            <p className="text-green-700 font-medium">Profile updated successfully!</p>
          </div>
        )}

        {/* Profile Picture Card */}
        <Card padding="lg" className="mb-6 animate-slide-up stagger-1">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-4xl shadow-lg">
              👤
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">{user.parentName}</h2>
              <p className="text-gray-500">{user.email}</p>
              <Badge variant="info" className="mt-2">
                Parent/Guardian
              </Badge>
            </div>
          </div>
        </Card>

        {/* Parent Information */}
        <Card padding="lg" className="mb-6 animate-slide-up stagger-2">
          <div className="flex items-center justify-between mb-6">
            <CardTitle className="flex items-center gap-2">
              <span>👨‍👩‍👧</span> Parent Information
            </CardTitle>
            {!isEditing && (
              <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                Edit
              </Button>
            )}
          </div>

          <div className="space-y-4">
            <Input
              label="Parent/Guardian Name"
              value={formData.parentName}
              onChange={(e) => setFormData((prev) => ({ ...prev, parentName: e.target.value }))}
              disabled={!isEditing}
            />
            <Input
              label="Email Address"
              type="email"
              value={formData.email}
              disabled
              className="bg-gray-50"
            />
          </div>
        </Card>

        {/* Child Information */}
        <Card padding="lg" className="mb-6 animate-slide-up stagger-3">
          <CardTitle className="flex items-center gap-2 mb-6">
            <span>👶</span> Child Information
          </CardTitle>

          <div className="space-y-4">
            <Input
              label="Child's Name"
              value={formData.childName}
              onChange={(e) => setFormData((prev) => ({ ...prev, childName: e.target.value }))}
              disabled={!isEditing}
            />
            <Select
              label="Grade Level"
              options={grades.map((g) => ({
                value: g.id,
                label: `${g.name} - ${g.description}`,
              }))}
              value={formData.childGradeLevel}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, childGradeLevel: e.target.value as GradeLevel }))
              }
              disabled={!isEditing}
            />
          </div>
        </Card>

        {/* Subject Preferences */}
        <Card padding="lg" className="mb-6 animate-slide-up stagger-4">
          <CardTitle className="flex items-center gap-2 mb-2">
            <span>📚</span> Subject Preferences
          </CardTitle>
          <p className="text-gray-500 text-sm mb-6">
            Select your child's favorite subjects for personalized recommendations
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {subjects.map((subject) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
                selected={formData.preferredSubjects.includes(subject.id)}
                onClick={() => isEditing && handleSubjectToggle(subject.id)}
                size="sm"
              />
            ))}
          </div>
          {!isEditing && (
            <p className="text-gray-400 text-sm mt-4 text-center">
              Click "Edit" to change subject preferences
            </p>
          )}
        </Card>

        {/* Save/Cancel Buttons */}
        {isEditing && (
          <div className="flex gap-4 justify-end animate-fade-in">
            <Button
              variant="outline"
              onClick={() => {
                setIsEditing(false);
                if (user) {
                  setFormData({
                    parentName: user.parentName,
                    email: user.email,
                    childName: user.child.name,
                    childGradeLevel: user.child.gradeLevel,
                    preferredSubjects: user.child.preferredSubjects,
                  });
                }
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleSave} isLoading={isSaving}>
              Save Changes
            </Button>
          </div>
        )}

        {/* Danger Zone */}
        <Card padding="lg" className="mt-8 border-2 border-red-100 animate-slide-up stagger-5">
          <CardTitle className="flex items-center gap-2 text-red-600 mb-4">
            <span>⚠️</span> Account Actions
          </CardTitle>
          <p className="text-gray-500 text-sm mb-4">
            Need help with your account? Contact us at{' '}
            <a href="mailto:hello@alphabex.com" className="text-purple-600 font-medium">
              hello@alphabex.com
            </a>
          </p>
        </Card>
      </div>
    </div>
  );
}
