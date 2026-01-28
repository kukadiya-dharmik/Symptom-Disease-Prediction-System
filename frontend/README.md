# Symptom Checker Frontend

Modern React application for AI-powered disease prediction.

## Features

✅ Clean healthcare UI with Tailwind CSS  
✅ Real-time symptom analysis  
✅ Animated confidence indicators  
✅ Loading and error states  
✅ Responsive design  
✅ Accessibility compliant  

## Quick Start

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configure Environment

```bash
# Edit .env file
VITE_API_URL=http://localhost:8000/api/v1
```

### 3. Run Development Server

```bash
npm run dev
```

App will open at: http://localhost:5173

### 4. Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── SymptomInput.jsx       # Input textarea
│   │   ├── ResultCard.jsx         # Results container
│   │   ├── SymptomChips.jsx       # Symptom tags
│   │   ├── DiseaseCard.jsx        # Individual prediction
│   │   ├── ConfidenceBar.jsx      # Animated progress bar
│   │   ├── LoadingState.jsx       # Loading animation
│   │   └── ErrorState.jsx         # Error handling
│   ├── services/
│   │   └── api.js                 # API client
│   ├── App.jsx                    # Main component
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Tailwind imports
├── index.html
├── package.json
├── tailwind.config.js             # Tailwind config
└── vite.config.js                 # Vite config
```

## Components

### SymptomInput
- Large textarea for symptom description
- Real-time validation
- Gradient submit button
- Loading state

### ResultCard
- Detected symptoms chips
- Disease predictions with confidence bars
- Severity badges (mild/moderate/severe)
- Medical suggestions
- Disclaimer

### LoadingState
- Animated medical icon
- Progress dots
- Loading message

### ErrorState
- Contextual error messages
- Retry button
- Clear instructions

## API Integration

```javascript
import { predictDisease } from './services/api';

const result = await predictDisease(symptomText, topK, minConfidence);
```

## Styling

Built with Tailwind CSS using custom design system:

- **Primary Blue**: `#0EA5E9` (Medical trust)
- **Secondary Green**: `#10B981` (Healing)
- **Gradient Background**: Sky Blue → Emerald Green
- **Animations**: Shimmer, fade-in, slide-in

## Accessibility

- WCAG 2.1 AA compliant
- Keyboard navigation
- Screen reader support
- Focus indicators
- Semantic HTML

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Environment Variables

```
VITE_API_URL - Backend API URL (default: http://localhost:8000/api/v1)
```

## License

Educational use only. Not for medical diagnosis.
