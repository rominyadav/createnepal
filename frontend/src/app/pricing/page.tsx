'use client'; // Added at the top to make this a Client Component

import React from 'react';
import { CheckIcon } from '@heroicons/react/20/solid';

const tiers = [
  {
    name: 'Starter',
    id: 'tier-starter',
    href: '/signup',
    price: { monthly: '$0', annually: '$0' },
    description: 'Perfect for individual creators and small businesses',
    features: [
      'Basic creator profile',
      'Connect with up to 5 brands',
      'Basic analytics',
      'Email support',
    ],
    featured: false,
  },
  {
    name: 'Pro',
    id: 'tier-pro',
    href: '/signup',
    price: { monthly: '$29', annually: '$290' },
    description: 'For growing creators and businesses',
    features: [
      'Everything in Starter',
      'Unlimited brand connections',
      'Advanced analytics',
      'Priority support',
      'Campaign management tools',
      'Custom reports',
    ],
    featured: true,
  },
  {
    name: 'Enterprise',
    id: 'tier-enterprise',
    href: '/contact',
    price: { custom: true },
    description: 'For large businesses and agencies',
    features: [
      'Everything in Pro',
      'Dedicated account manager',
      'API access',
      'Custom integrations',
      'SLA & personalized support',
      'Team collaboration tools',
    ],
    featured: false,
  },
];

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = React.useState('monthly');

  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Choose the perfect plan for your needs. Start for free, upgrade anytime.
          </p>
        </div>

        <div className="mt-16 flex justify-center">
          <div className="inline-flex rounded-lg bg-gray-100 p-1">
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={classNames(
                'px-4 py-2 text-sm font-medium rounded-md',
                billingCycle === 'monthly'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-700 hover:text-gray-900'
              )}
            >
              Monthly billing
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('annually')}
              className={classNames(
                'px-4 py-2 text-sm font-medium rounded-md',
                billingCycle === 'annually'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-700 hover:text-gray-900'
              )}
            >
              Annual billing <span className="text-purple-600">(Save 17%)</span>
            </button>
          </div>
        </div>

        <div className="mt-16 grid max-w-lg grid-cols-1 items-center gap-y-6 sm:mx-auto lg:max-w-5xl lg:grid-cols-3 lg:gap-x-8">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={classNames(
                'flex flex-col rounded-3xl p-8 ring-1 ring-gray-200',
                tier.featured
                  ? 'bg-gradient-to-b from-purple-50 to-white ring-2 ring-purple-500'
                  : 'bg-white'
              )}
            >
              <h3
                id={tier.id}
                className={classNames(
                  'text-xl font-semibold',
                  tier.featured ? 'text-purple-600' : 'text-gray-900'
                )}
              >
                {tier.name}
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                {tier.description}
              </p>
              <p className="mt-6 flex items-baseline gap-x-1">
                {tier.price.custom ? (
                  <>
                    <span className="text-4xl font-bold tracking-tight text-gray-900">
                      Custom
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-4xl font-bold tracking-tight text-gray-900">
                      {billingCycle === 'monthly' ? tier.price.monthly : tier.price.annually}
                    </span>
                    <span className="text-sm font-semibold leading-6 text-gray-600">
                      {billingCycle === 'monthly' ? '/month' : '/year'}
                    </span>
                  </>
                )}
              </p>
              <a
                href={tier.href}
                className={classNames(
                  'mt-6 block rounded-md py-2 px-3 text-center text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
                  tier.featured
                    ? 'bg-purple-600 text-white shadow-sm hover:bg-purple-500 focus-visible:outline-purple-600'
                    : 'text-purple-600 ring-1 ring-inset ring-purple-200 hover:ring-purple-300 focus-visible:outline-white'
                )}
              >
                {tier.name === 'Enterprise' ? 'Contact sales' : 'Get started'}
              </a>
              <ul
                role="list"
                className="mt-8 space-y-3 text-sm leading-6 text-gray-600"
              >
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-x-3">
                    <CheckIcon
                      className="h-6 w-5 flex-none text-purple-600"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}