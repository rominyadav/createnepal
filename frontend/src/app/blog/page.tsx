import React from 'react';
import Link from 'next/link';
import { CalendarIcon, ClockIcon } from '@heroicons/react/20/solid';

const featuredPost = {
  id: 1,
  title: 'The Future of Influencer Marketing in Nepal',
  href: '/blog/future-of-influencer-marketing-nepal',
  description:
    'How the influencer marketing landscape is evolving in Nepal and what it means for brands and creators.',
  date: 'Aug 12, 2025',
  datetime: '2025-08-12',
  readTime: '6 min read',
  category: { name: 'Trends', href: '/blog/category/trends' },
  imageUrl:
    'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80',
  author: {
    name: 'Rajesh Shrestha',
    imageUrl:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  },
};

const posts = [
  {
    id: 2,
    title: '10 Tips for Brands to Work with Nepali Content Creators',
    href: '/blog/tips-brands-nepali-creators',
    description: 'Learn how to effectively collaborate with Nepali influencers for your next campaign.',
    date: 'Aug 5, 2025',
    datetime: '2025-08-05',
    readTime: '4 min read',
    category: { name: 'Brands', href: '/blog/category/brands' },
    author: {
      name: 'Anita Gurung',
      imageUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
  },
  {
    id: 3,
    title: 'How to Monetize Your Social Media Following in Nepal',
    href: '/blog/monetize-social-media-nepal',
    description: 'Practical strategies for Nepali content creators to turn their passion into profit.',
    date: 'Jul 28, 2025',
    datetime: '2025-07-28',
    readTime: '5 min read',
    category: { name: 'Creators', href: '/blog/category/creators' },
    author: {
      name: 'Bikram Thapa',
      imageUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
  },
  {
    id: 4,
    title: 'The Rise of Micro-Influencers in Nepal',
    href: '/blog/rise-of-micro-influencers-nepal',
    description: 'Why micro-influencers are becoming the preferred choice for Nepali brands.',
    date: 'Jul 21, 2025',
    datetime: '2025-07-21',
    readTime: '3 min read',
    category: { name: 'Trends', href: '/blog/category/trends' },
    author: {
      name: 'Sita Rai',
      imageUrl: 'https://randomuser.me/api/portraits/women/65.jpg',
    },
  },
];

function BlogPostCard({ post, isFeatured = false }: { post: any; isFeatured?: boolean }) {
  return (
    <article className={isFeatured ? 'lg:col-span-2' : ''}>
      <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 hover:shadow-md transition-all duration-200">
        {isFeatured && (
          <div className="aspect-w-3 aspect-h-2">
            <img
              src={post.imageUrl}
              alt=""
              className="h-56 w-full object-cover object-center sm:h-64 md:h-72 lg:h-80"
            />
          </div>
        )}
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center space-x-3">
            <span className="inline-flex items-center rounded-full bg-purple-50 px-3 py-0.5 text-sm font-medium text-purple-700">
              {post.category.name}
            </span>
            <div className="flex items-center text-sm text-gray-500">
              <CalendarIcon className="mr-1.5 h-4 w-4 flex-shrink-0 text-gray-400" aria-hidden="true" />
              <time dateTime={post.datetime}>{post.date}</time>
              <span className="mx-1">·</span>
              <span className="flex items-center">
                <ClockIcon className="mr-1.5 h-4 w-4 flex-shrink-0 text-gray-400" aria-hidden="true" />
                {post.readTime}
              </span>
            </div>
          </div>
          <h3 className="mt-4 text-xl font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
            <Link href={post.href}>
              <span className="absolute inset-0" />
              {post.title}
            </Link>
          </h3>
          <p className="mt-3 text-base text-gray-600">{post.description}</p>
          {post.author && (
            <div className="mt-6 flex items-center">
              <div className="flex-shrink-0">
                <span className="sr-only">{post.author.name}</span>
                <img 
                  className="h-10 w-10 rounded-full" 
                  src={post.author.imageUrl} 
                  alt={post.author.name} 
                />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">{post.author.name}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function BlogPage() {
  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Create Nepal Blog
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Insights, trends, and tips for creators and brands in Nepal's digital space.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl auto-rows-fr grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          <BlogPostCard post={featuredPost} isFeatured />
          {posts.map((post) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="/blog/archive"
            className="rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-purple-600 shadow-sm ring-1 ring-inset ring-purple-200 hover:bg-purple-50"
          >
            View all posts
          </Link>
        </div>
      </div>
    </div>
  );
}