# CreateNepal - Influencer Marketing Platform

CreateNepal is a modern influencer marketing platform that connects brands with content creators in Nepal. This platform simplifies the process of influencer marketing by providing tools for campaign management, creator discovery, and performance analytics.

## 🌟 Features

### For Brands
- **AI-Powered Matchmaking** - Find the most relevant influencers for your brand
- **Campaign Management** - Create and manage influencer campaigns from start to finish
- **Performance Analytics** - Track ROI and campaign performance with detailed insights
- **Secure Payments** - Transparent and secure payment processing

### For Creators
- **Discover Campaigns** - Find and apply for brand campaigns that match your niche
- **Portfolio Showcase** - Display your best work and grow your personal brand
- **Secure Payments** - Get paid fairly and on time
- **Community** - Connect with other creators and grow your network

## 🚀 Getting Started

### Prerequisites
- Node.js 18.0.0 or later
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://gitlab.com/anzanlfc/createnepal.git
   cd createnepal/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory and add the following:
   ```
   NEXT_PUBLIC_API_URL=your_api_url_here
   # Add other environment variables as needed
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   The application will be available at [http://localhost:3000](http://localhost:3000)

## 🔧 Tech Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **State Management**: React Context API
- **Form Handling**: React Hook Form
- **Icons**: Custom SVGs and Heroicons

## 📱 Social Login Integration

The platform supports social login through multiple providers:
- Google
- Apple
- YouTube
- Instagram
- TikTok

## 📂 Project Structure

```
frontend/
├── src/
│   ├── app/                    # App router pages
│   │   ├── brands/            # Brands landing page
│   │   ├── influencers/       # Influencers landing page
│   │   ├── signup/            # Signup flows
│   │   └── ...
│   ├── components/            # Reusable components
│   ├── styles/                # Global styles
│   └── utils/                 # Utility functions
├── public/                    # Static files
└── tailwind.config.ts         # Tailwind CSS configuration
```

## 🌐 Deployment

### Vercel (Recommended)
The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

### Other Platforms
You can also deploy to other platforms like:
- [Netlify](https://www.netlify.com/)
- [AWS Amplify](https://aws.amazon.com/amplify/)
- [Heroku](https://www.heroku.com/)

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📧 Contact

Project Link: [https://gitlab.com/anzanlfc/createnepal](https://gitlab.com/anzanlfc/createnepal)

## 🙏 Acknowledgments

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
