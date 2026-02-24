'use client';

import Link from 'next/link';
import { Button, Card } from '@/components/ui';
import { subjects, testimonials, grades } from '@/data/constants';

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative gradient-hero py-16 sm:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Floating decorations */}
            <div className="absolute top-20 left-10 text-5xl animate-float opacity-50 hidden lg:block">
              📚
            </div>
            <div className="absolute top-40 right-20 text-4xl animate-float stagger-2 opacity-50 hidden lg:block">
              🔢
            </div>
            <div className="absolute bottom-20 left-20 text-4xl animate-float stagger-3 opacity-50 hidden lg:block">
              🔬
            </div>
            <div className="absolute bottom-40 right-10 text-5xl animate-float stagger-1 opacity-50 hidden lg:block">
              ⭐
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 animate-slide-up">
              Where Little Minds{' '}
              <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                Grow Big!
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-8 animate-slide-up stagger-1">
              Fun and engaging 30-minute tutoring sessions designed especially for young learners from Gr000 to Gr3.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up stagger-2">
              <Link href="/register">
                <Button size="lg" className="w-full sm:w-auto">
                  Book a Session
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Sign In
                </Button>
              </Link>
            </div>

            {/* Trust badges */}
            <div className="mt-12 flex flex-wrap justify-center gap-6 text-gray-500 animate-fade-in stagger-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">👨‍👩‍👧</span>
                <span className="font-medium">500+ Happy Families</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">⭐</span>
                <span className="font-medium">4.9/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎓</span>
                <span className="font-medium">Expert Tutors</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Subjects
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from our fun and engaging subjects taught by experienced tutors who love working with kids!
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
            {subjects.map((subject, index) => (
              <Card
                key={subject.id}
                hover
                padding="lg"
                className={`text-center animate-slide-up stagger-${index + 1}`}
                style={{ backgroundColor: subject.bgColor }}
              >
                <div className="text-6xl mb-4 animate-bounce-gentle">{subject.emoji}</div>
                <h3
                  className="text-2xl font-bold mb-2"
                  style={{ color: subject.color }}
                >
                  {subject.name}
                </h3>
                <p className="text-gray-600">
                  {subject.id === 'english' &&
                    'Reading, writing, phonics, and storytelling adventures!'}
                  {subject.id === 'maths' &&
                    'Numbers, shapes, counting, and fun math games!'}
                  {subject.id === 'science' &&
                    'Exciting experiments and discovering the world around us!'}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Grade Levels Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Grade Levels
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We cater to young learners at every stage of their early education journey.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {grades.map((grade, index) => (
              <Card
                key={grade.id}
                padding="md"
                className={`text-center animate-scale-in stagger-${(index % 5) + 1}`}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold">{grade.name}</span>
                </div>
                <p className="text-sm text-gray-600 font-medium">{grade.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Booking a session is as easy as 1-2-3!
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: 1,
                icon: '📚',
                title: 'Choose a Subject',
                description: "Pick from English, Maths, or Science based on your child's interests and needs.",
                color: '#E8D5F2',
              },
              {
                step: 2,
                icon: '📅',
                title: 'Pick a Time',
                description: "Select a convenient date and time slot that fits your family's schedule.",
                color: '#C5E8D5',
              },
              {
                step: 3,
                icon: '✨',
                title: 'Book Your Session',
                description: 'Confirm your booking and get ready for a fun learning adventure!',
                color: '#F8D5DD',
              },
            ].map((item, index) => (
              <div
                key={item.step}
                className={`text-center animate-slide-up stagger-${index + 1}`}
              >
                <div className="relative inline-block mb-6">
                  <div
                    className="w-24 h-24 rounded-3xl flex items-center justify-center text-4xl mx-auto shadow-lg"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/register">
              <Button size="lg">Get Started Today</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              What Parents Say
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join hundreds of happy families who trust Alphabex with their children's education.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card
                key={testimonial.id}
                padding="lg"
                className={`animate-slide-up stagger-${index + 1}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full flex items-center justify-center text-2xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{testimonial.content}"</p>
                <div className="flex gap-1 mt-4 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>⭐</span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-purple-500 to-pink-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Start Your Child's Learning Journey?
          </h2>
          <p className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto">
            Sign up today and book your first session. Watch your little one grow into a confident, curious learner!
          </p>
          <Link href="/register">
            <Button
              size="lg"
              className="bg-white text-purple-600 hover:bg-purple-50 hover:from-white hover:to-white"
            >
              Start Learning Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
