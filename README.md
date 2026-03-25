# Greenhouse Meetings Management System

A comprehensive React.js meeting management application with dynamic filtering, grouping, and full CRUD operations.

## 🚀 Features

### 📋 Meeting Management
- **Create Meetings**: Add new meetings with form validation
- **Edit Meetings**: Modify existing meeting details
- **Delete Meetings**: Remove meetings with confirmation
- **View Meetings**: View detailed meeting information
- **Meeting Lifecycle**: Accept → Join → Record → Pause → Resume → Stop → Complete workflow

### 🎥 Screen Recording & Timer
- **Join Meeting**: Start screen recording with audio for any meeting
- **Real-time Timer**: HH:MM:SS format timer that tracks meeting duration
- **Screen Capture**: Records screen, window, or browser tab with system audio
- **Pause/Resume**: Pause both timer and recording, then resume seamlessly
- **Auto-save**: Recording automatically downloads as WebM video file when stopped
- **Single Active Meeting**: Only one meeting can record at a time for resource management
- **Visual Indicators**: Recording status with pulsing red dot and clear state labels

### 📊 Smart Grouping & Filtering
- **Dynamic Date Range**: Automatically shows meetings from 7 days ago to 7 days ahead
- **Intelligent Grouping**: 
  - **Past Dates**: Completed meetings before today
  - **Today**: Meetings scheduled for today
  - **This Week**: Meetings in the next 7 days
- **Real-time Updates**: Groups update automatically as meeting status changes

### 🎨 Modern UI/UX
- **Responsive Design**: Mobile-friendly layout with Tailwind CSS
- **Smooth Animations**: Motion/react for transitions
- **Status Indicators**: Color-coded badges and visual feedback
- **Interactive Elements**: Hover actions and contextual buttons

## 🛠️ Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Motion/react
- **Build Tool**: Vite
- **Language**: TypeScript
- **Package Manager**: npm

## 📋 Project Structure

```
greenhouse-meetings/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── MeetingForm.tsx
│   │   ├── EditMeetingForm.tsx
│   │   ├── ViewMeetingDialog.tsx
│   │   ├── MeetingTable.tsx
│   │   ├── MeetingGroup.tsx
│   │   ├── MeetingRow.tsx
│   │   ├── MeetingRecorder.tsx  # Screen recording and timer controls
│   │   ├── FilterBar.tsx
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── StatusBadge.tsx
│   ├── data/              # Data layer
│   │   └── mockData.ts
│   ├── utils/             # Utility functions
│   │   └── dateUtils.ts
│   ├── types.ts           # TypeScript interfaces (includes recording types)
│   ├── App.tsx           # Main application component
│   └── main.tsx          # Application entry point
├── public/               # Static assets
├── index.html            # HTML template
├── package.json          # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts        # Vite configuration
└── README.md            # This file
```

## 🚀 Quick Start

### Prerequisites
- **Node.js**: Version 18.0 or higher
- **npm**: Version 8.0 or higher

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd greenhouse-meetings
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to `http://localhost:3000`

## 📱 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run TypeScript linting
npm run clean        # Clean build directory
```

## 🎯 Core Functionality

### Meeting Actions
- **📝 Create**: Click "Create Meeting" button → Fill form → Auto-assign to group
- **✏️ Edit**: Click edit icon → Modify details → Update in real-time
- **👁️ View**: Click eye icon → Show all meeting details
- **✅ Accept**: Click accept button → Change status to "Running"
- **🎥 Join**: Click join button → Start screen recording with timer
- **⏸️ Pause**: Click pause button → Pause timer and recording
- **▶️ Re-Join**: Click re-join button → Resume paused recording
- **🛑 Stop**: Click stop button → End recording, save video, enable other meetings
- **🗑️ Delete**: Click trash icon → Remove meeting permanently

### Recording Workflow
1. **Join Meeting**: Select screen/window/tab → Recording starts with timer
2. **Recording Active**: Timer counts up, red dot indicator shows "Screen Recording"
3. **Pause**: Both timer and recording pause, "Re-Join" button appears
4. **Resume**: Click "Re-Join" → Timer and recording continue from pause point
5. **Stop**: Recording saves as `{meeting-name}-screen-recording.webm`, meeting marked "Completed"
6. **State Management**: Only one meeting can record at a time

### Smart Features
- **📅 Dynamic Date Range**: Shows meetings from [today-7] to [today+7]
- **🔄 Auto Grouping**: Meetings move between groups based on date/status
- **⏰ Time Tracking**: Automatic end time recording for completed meetings
- **✅ Form Validation**: Real-time validation with error messages
- **📊 Status Management**: Visual status transitions and updates

## 🎨 UI Components

### Meeting Status Types
- **🟢 Coming-Up**: Scheduled for future, shows Accept button
- **🔵 Running**: Currently in progress, shows Join and End buttons
- **🟢 Completed**: Finished, shows in Past Dates with end time

### Responsive Breakpoints
- **Mobile**: < 768px - Stacked layout, simplified actions
- **Tablet**: 768px - 1024px - Optimized table view
- **Desktop**: > 1024px - Full layout with all features

## 📊 Data Management

### Sample Data
- **15 Sample Meetings**: From March 23-27, 2026
- **Realistic Scenarios**: Various meeting types and statuses
- **Proper Formatting**: Consistent date/time formats

### Date Utilities
- **Smart Parsing**: Handles multiple date formats automatically
- **Group Assignment**: Intelligent group based on date proximity
- **Range Filtering**: Dynamic 14-day window filtering

## 🔧 Development

### Component Architecture
- **Functional Components**: All components are React functional components
- **TypeScript**: Full type safety with proper interfaces
- **Props Drilling**: Clean prop passing for component communication
- **State Management**: Local state with React hooks (useState, useMemo)

### Styling Approach
- **Tailwind CSS**: Utility-first CSS framework
- **Design System**: Consistent colors, spacing, and typography
- **Responsive**: Mobile-first responsive design
- **Animations**: Smooth transitions with Motion/react

## 📱 Browser Support

### Modern Browsers
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Features Used
- **ES6+ Modules**: Modern JavaScript features
- **CSS Grid/Flexbox**: Advanced layout capabilities
- **Local Storage**: For potential future persistence
- **Responsive Design**: Mobile-optimized layouts

## 🚀 Production Deployment

### Build Process
```bash
npm run build
```

### Preview
```bash
npm run preview
```

### Environment Variables
Create `.env.local` file for configuration:
```env
VITE_APP_TITLE=Greenhouse Meetings
VITE_API_BASE_URL=https://your-api.com
```

## 🔄 Project Timeline

### Version History
- **v1.0.0** - Initial release with core meeting management
  - Basic CRUD operations
  - Meeting grouping by date
  - Static date filtering
  - Responsive design

- **v1.1.0** - Enhanced meeting lifecycle management
  - Dynamic date range filtering
  - Meeting status transitions (Coming-Up → Running → Completed)
  - End time tracking for completed meetings
  - Advanced form validation
  - Improved UI/UX with animations
  - Enhanced meeting details view

- **v1.2.0** - Screen recording and timer functionality
  - Screen recording with audio capture
  - Real-time meeting timer (HH:MM:SS format)
  - Pause/Resume recording capabilities
  - Single active meeting constraint
  - Automatic video file download
  - Enhanced meeting state management
  - Visual recording indicators

### Future Enhancements (Planned)
- **v1.3.0** - Advanced collaboration features
  - Meeting participant management
  - Calendar integration
  - Meeting reminders and notifications
  - File attachments for meetings
  - Advanced filtering and search
  - Export functionality (PDF, CSV)
  - Dark mode support
  - Recording cloud storage integration
  - Meeting transcription services

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Run tests: `npm run lint && npm run test`
5. Commit changes: `git commit -m "Add your feature"`
6. Push to branch: `git push origin feature/your-feature`
7. Create pull request

### Code Style Guidelines
- Use TypeScript for all new code
- Follow existing component patterns
- Add proper error handling
- Include responsive design considerations
- Write meaningful commit messages

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **React Team** - For the amazing React framework
- **Vite Team** - For the blazing fast build tool
- **Tailwind CSS** - For the utility-first CSS framework
- **Lucide** - For the beautiful icon library
- **Motion** - For the smooth animation library

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
