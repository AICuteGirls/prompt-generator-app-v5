# Prompt Generator PRO - Design Document

## Overview
A mobile app that transforms simple image prompts into structured, professional prompts for photo and cinema generation. The app helps users create detailed technical specifications for AI image generators (Midjourney, Stable Diffusion, DALL-E).

## Screen List

1. **Home Screen** - Main entry point with mode selection
2. **Photo Prompt Generator** - Detailed form for photo prompts
3. **Cinema Prompt Generator** - Detailed form for cinema prompts
4. **Generated Prompt Display** - Shows the final structured prompt
5. **Prompt History** - View previously generated prompts
6. **Settings** - App preferences and information

## Primary Content and Functionality

### Home Screen
- **Header**: "Эксклюзивно для Клуба «Нейротворцы PRO», Владимир "ПовелИИтель" Толгский"
- **Mode Selection Buttons**:
  - "📷 Фото-промпт" - Opens photo prompt generator
  - "🎬 Кино-промпт" - Opens cinema prompt generator
- **Quick Access**: Link to recent prompts
- **Info Section**: Brief description of the app's purpose

### Photo Prompt Generator
- **Input Field**: User's initial prompt/idea
- **Form Sections**:
  - Genre & Subject (жанр, сюжет)
  - Mood & Style (настроение, стиль)
  - Camera Settings (камера, объектив, диафрагма, выдержка, ISO)
  - Lighting Setup (освещение, источники света)
  - Composition & Framing (ракурс, композиция)
  - Place & Environment (место действия)
  - Person/Model (персонаж, если требуется)
  - Appearance & Clothing (одежда, аксессуары, макияж)
  - Action & Pose (действие, поза, эмоции)
  - Storytelling Tip (смысл кадра, история)
- **Generate Button**: Creates structured prompt
- **Copy Button**: Copy result to clipboard

### Cinema Prompt Generator
- **Input Field**: User's initial prompt/idea
- **Form Sections**:
  - Time & Weather (время суток, погода, место)
  - Emotional Vector (эмоциональный вектор)
  - Camera Angle & Lens (ракурс, линза, фокусное расстояние)
  - Depth & Composition (слои, композиция)
  - Key Light (характер, направление, цветовая температура)
  - Fill Light (уровень, способ)
  - Back/Rim Light (контровый свет, цвет)
  - Practical/Accent Lights (практические источники)
  - Atmosphere (haze, smoke, steam, dust)
  - Camera Movement (тип движения, скорость, функция)
  - Color Palette (цветовая палитра, дуальность)
  - Optics & Texture (диффузия, флейры, зерно)
  - Storytelling Tip (смысл сцены)
- **Generate Button**: Creates structured prompt
- **Copy Button**: Copy result to clipboard

### Generated Prompt Display
- **Full Structured Prompt**: English text formatted for AI generators
- **Copy to Clipboard**: One-tap copy
- **Share**: Share via messaging/email
- **Save to History**: Store for future reference
- **Regenerate**: Go back and modify inputs
- **New Prompt**: Start fresh

### Prompt History
- **List View**: All previously generated prompts
- **Search/Filter**: Find by date or keywords
- **Delete**: Remove individual prompts
- **View Details**: See full prompt and original inputs
- **Copy**: Quick copy to clipboard

### Settings
- **About**: App information and credits
- **Theme**: Light/Dark mode toggle
- **Clear History**: Remove all saved prompts
- **Export**: Export prompts as text file

## Key User Flows

### Photo Prompt Generation Flow
1. User taps "📷 Фото-промпт" on Home
2. Enters initial idea in text field
3. Fills out form sections (can skip optional fields)
4. Taps "Generate" button
5. Views structured prompt on Display screen
6. Can copy, share, or save to history
7. Can go back to modify and regenerate

### Cinema Prompt Generation Flow
1. User taps "🎬 Кино-промпт" on Home
2. Enters initial idea in text field
3. Fills out detailed form sections
4. Taps "Generate" button
5. Views structured prompt on Display screen
6. Can copy, share, or save to history
7. Can go back to modify and regenerate

### View History Flow
1. User taps "History" tab
2. Sees list of previously generated prompts
3. Can search/filter prompts
4. Taps prompt to view full details
5. Can copy, delete, or regenerate

## Color Choices

- **Primary**: Deep Purple (#7C3AED) - Represents creativity and AI
- **Secondary**: Cyan (#06B6D4) - Tech/modern aesthetic
- **Background**: Off-white (#F8FAFC) - Clean, professional
- **Dark Background**: Deep Navy (#0F172A) - For dark mode
- **Accent**: Gold (#F59E0B) - For "PRO" club exclusive feel
- **Text Primary**: Dark Gray (#1E293B) - Main text
- **Text Secondary**: Medium Gray (#64748B) - Secondary text
- **Success**: Green (#10B981) - For confirmations
- **Error**: Red (#EF4444) - For warnings

## Design Principles

1. **Professional & Clean**: Minimal, focused interface
2. **Mobile-First**: Optimized for one-handed usage
3. **Accessibility**: Large touch targets, clear hierarchy
4. **Efficiency**: Quick access to main functions
5. **Exclusive Feel**: Premium branding for "PRO" club
6. **Dark Mode Support**: Full dark mode implementation
