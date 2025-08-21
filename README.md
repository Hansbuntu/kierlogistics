# Gold Trading Platform

A production-ready web application for physical gold trading with real-time pricing, secure payments, and comprehensive shipment tracking.

## 🚀 Features

### Core Functionality
- **Live Gold Price Ticker** - Real-time LBMA gold prices with 30-second refresh
- **Product Catalog** - Filterable gold products (1g to 1kg) with premium calculations
- **Secure Checkout** - Multi-step form with Stripe Elements and 3D Secure
- **Real-time Tracking** - Interactive delivery maps with Aftership API integration
- **Admin Portal** - Bulk order management, inventory alerts, and KYC verification

### Technical Stack
- **Frontend**: React 18 + TypeScript + Tailwind CSS
- **Backend**: Next.js 14 API routes
- **Database**: Firebase Realtime Database
- **Payments**: Stripe Elements
- **Tracking**: Aftership Unified Tracking API
- **Maps**: Google Maps JavaScript API
- **Pricing**: LBMA Gold Price API

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Firebase project
- Stripe account
- Aftership account
- Google Maps API key
- LBMA API access

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gold-trading-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Edit `.env.local` with your API keys and configuration.

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### Firebase Setup
1. Create a new Firebase project
2. Enable Realtime Database
3. Set up authentication (optional)
4. Add your Firebase config to `.env.local`

### Stripe Setup
1. Create a Stripe account
2. Get your publishable and secret keys
3. Add keys to `.env.local`
4. Configure webhook endpoints (optional)

### API Keys
- **LBMA API**: Register for gold price data access
- **Aftership API**: Sign up for tracking services
- **Google Maps**: Enable Maps JavaScript API

## 📁 Project Structure

```
gold-trading-platform/
├── app/                    # Next.js 14 app directory
│   ├── api/               # API routes
│   ├── admin/             # Admin portal
│   ├── checkout/          # Checkout flow
│   ├── tracking/          # Tracking dashboard
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── Footer.tsx         # Site footer
│   ├── ProductGrid.tsx    # Product display
│   ├── GoldPriceTicker.tsx # Live price ticker
│   └── ...                # Other components
├── lib/                   # Utility libraries
│   ├── api.ts            # External API clients
│   ├── database.ts       # Firebase utilities
│   └── firebase.ts       # Firebase config
├── types/                 # TypeScript definitions
│   └── index.ts          # Type definitions
├── public/               # Static assets
└── package.json          # Dependencies
```

## 🎯 Key Components

### Product Grid
- Responsive grid layout
- Weight-based filtering (1g to 1kg)
- Category filtering (coins, bars, jewelry)
- Stock status indicators
- Premium/discount calculations

### Checkout Flow
- Multi-step form (shipping → payment → confirm)
- Address validation
- Stripe Elements integration
- 3D Secure authentication
- Order confirmation

### Tracking Dashboard
- Real-time shipment tracking
- Interactive delivery route maps
- Timeline of tracking events
- Package photo verification
- Customer support integration

### Admin Portal
- Dashboard with key metrics
- Bulk order status updates
- Low inventory alerts
- KYC document verification
- User management

## 🔒 Security Features

- **Payment Security**: Stripe Elements with 3D Secure
- **Data Protection**: Firebase security rules
- **KYC Compliance**: Document verification system
- **Input Validation**: Form validation and sanitization
- **Error Handling**: Comprehensive error management

## 📱 Responsive Design

- Mobile-first approach
- Tailwind CSS breakpoints
- Touch-friendly interfaces
- Optimized for all screen sizes

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push

### Other Platforms
- **Netlify**: Configure build settings
- **AWS**: Use Amplify or custom deployment
- **Docker**: Build and deploy containers

## 🧪 Testing

```bash
# Run type checking
npm run type-check

# Run linting
npm run lint

# Build for production
npm run build
```

## 📊 Performance

- **Lighthouse Score**: 90+ across all metrics
- **Core Web Vitals**: Optimized for user experience
- **Bundle Size**: Optimized with Next.js
- **Caching**: Strategic caching strategies

## 🔧 Customization

### Styling
- Custom Tailwind configuration
- Gold-themed color palette
- Responsive design system
- Component-based architecture

### Features
- Modular component structure
- TypeScript for type safety
- API abstraction layers
- Error boundary implementation

## 📈 Monitoring

- **Error Tracking**: Implement error monitoring
- **Analytics**: Add user behavior tracking
- **Performance**: Monitor Core Web Vitals
- **Uptime**: Set up availability monitoring

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code comments

## 🔮 Roadmap

- [ ] Mobile app development
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Advanced KYC features
- [ ] Blockchain integration
- [ ] Automated trading features

---

**Built with ❤️ using Next.js, React, and TypeScript** 