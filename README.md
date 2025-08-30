# Synapse - Interactive Notes Dashboard

A modern, feature-rich notes management platform built with Next.js, React, and Tailwind CSS.

## ✨ Features

### 🎯 Interactive Dashboard
- **Real-time Analytics**: Interactive charts showing notes creation trends, priority distribution, and status overview
- **Smart Statistics**: Productivity score calculation, recent activity tracking, and comprehensive metrics
- **Quick Actions**: One-click access to create notes, refresh data, and manage notifications

### 📝 Enhanced Note Management
- **Advanced Filtering**: Filter by tags, priority, status, and search queries
- **Smart Sorting**: Sort by newest, oldest, title, priority, or status
- **Rich Metadata**: Add tags, set priorities (low/medium/high), and manage status (draft/published/archived)
- **Dual View Modes**: Switch between grid and list views for optimal organization

### 🔍 Powerful Search & Organization
- **Multi-criteria Search**: Search across titles, content, tags, and metadata
- **Tag Management**: Create, manage, and filter by custom tags
- **Priority System**: Organize notes by importance levels
- **Status Tracking**: Monitor note lifecycle from draft to published to archived

### 📊 Analytics & Insights
- **Interactive Charts**: 
  - Line charts for time-based trends (7d, 30d, 90d views)
  - Bar charts for priority distribution
  - Pie charts for status overview
- **Productivity Metrics**: Track your note-taking efficiency and progress
- **Activity Feed**: Real-time updates on recent note activities

### 🎨 Modern UI/UX
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: CSS animations and transitions for enhanced user experience
- **Dark/Light Theme**: Beautiful gradient backgrounds and modern card designs
- **Accessibility**: Keyboard navigation and screen reader support

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd synapse-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Configure your backend API URL
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Architecture

### Frontend Stack
- **Next.js 15**: React framework with App Router
- **React 19**: Latest React with hooks and modern patterns
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **React Icons**: Beautiful icon library

### Component Structure
```
src/
├── app/
│   ├── dashboard/          # Main dashboard page
│   ├── login/             # Authentication
│   └── register/          # User registration
├── components/
│   ├── dashboard/         # Dashboard-specific components
│   │   ├── InteractiveChart.tsx    # Analytics charts
│   │   ├── ActivityFeed.tsx        # Recent activity
│   │   ├── QuickActions.tsx        # Action buttons
│   │   ├── NotificationCenter.tsx  # Notifications
│   │   ├── StatsOverview.tsx       # Statistics cards
│   │   ├── SearchAndFilters.tsx    # Search & filtering
│   │   ├── CreateNoteForm.tsx      # Note creation/editing
│   │   ├── NotesList.tsx           # Notes display
│   │   └── NoteCard.tsx            # Individual note cards
│   └── ui/                # Reusable UI components
└── hooks/                 # Custom React hooks
```

## 🔧 Configuration

### Backend Integration
The dashboard connects to a Node.js/Express backend API. Ensure your backend provides these endpoints:

- `POST /api/notes` - Create notes
- `GET /api/notes` - Fetch notes
- `PUT /api/notes/:id` - Update notes
- `DELETE /api/notes/:id` - Delete notes

### Environment Variables
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_APP_NAME=Synapse
```

## 📱 Responsive Design

The dashboard is fully responsive and optimized for:
- **Desktop**: Full-featured experience with sidebar and detailed views
- **Tablet**: Adaptive layout with collapsible sections
- **Mobile**: Touch-friendly interface with mobile-optimized navigation

## 🎨 Customization

### Themes
- Modify color schemes in `tailwind.config.ts`
- Update gradient backgrounds in `globals.css`
- Customize component styles in individual component files

### Components
- All components are modular and easily customizable
- Props interfaces are well-defined for easy extension
- CSS classes follow consistent naming conventions

## 🚀 Performance Features

- **Lazy Loading**: Components load on demand
- **Optimized Rendering**: Efficient React rendering with proper key props
- **CSS Animations**: Hardware-accelerated animations
- **Responsive Images**: Optimized image loading and display

## 🔒 Security

- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Client-side and server-side validation
- **XSS Protection**: Sanitized user inputs
- **CSRF Protection**: Built-in Next.js security features

## 📈 Future Enhancements

- [ ] Real-time collaboration features
- [ ] Advanced analytics and reporting
- [ ] Integration with external services
- [ ] Mobile app development
- [ ] AI-powered note suggestions
- [ ] Advanced search with natural language processing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code examples

---

**Built with ❤️ using Next.js, React, and Tailwind CSS**
