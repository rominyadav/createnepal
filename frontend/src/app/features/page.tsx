import React from 'react';
import { CheckCircleIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

const features = [
  {
    name: 'For Creators',
    description: 'Grow your audience and monetize your content',
    features: [
      'Connect with top brands',
      'Manage collaborations in one place',
      'Get paid on time',
      'Access exclusive opportunities',
    ],
    cta: 'Join as Creator',
    href: '/signup/creator',
    gradient: 'from-purple-500 to-blue-500',
  },
  {
    name: 'For Brands',
    description: 'Find the perfect creators for your campaigns',
    features: [
      'Discover vetted creators',
      'Streamline campaign management',
      'Track performance metrics',
      'Scale your influencer marketing',
    ],
    cta: 'Join as Brand',
    href: '/signup/business',
    gradient: 'from-blue-500 to-purple-500',
  },
];

export default function FeaturesPage() {
  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Powerful features for creators and brands
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Everything you need to succeed in the creator economy
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:gap-8">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="flex flex-col rounded-2xl bg-gray-50 p-8 ring-1 ring-gray-200"
            >
              <h3 className="text-2xl font-bold text-gray-900">{feature.name}</h3>
              <p className="mt-2 text-gray-600">{feature.description}</p>
              <ul role="list" className="mt-8 flex-1 space-y-4">
                {feature.features.map((item) => (
                  <li key={item} className="flex items-center gap-x-3">
                    <CheckCircleIcon className="h-6 w-6 text-purple-500" aria-hidden="true" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={feature.href}
                className={`mt-8 inline-flex items-center justify-center rounded-md bg-gradient-to-r ${feature.gradient} px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600`}
              >
                {feature.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
