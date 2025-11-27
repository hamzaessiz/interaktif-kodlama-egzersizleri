# C# Interactive Learning Platform - Design Guidelines

## Design Approach
**Design System**: Material Design adapted for educational coding platform
**References**: Inspired by Codecademy's learning interface, VS Code's editor familiarity, and FreeCodeCamp's progress tracking

**Core Principles**:
- Focus-driven layouts that minimize cognitive load
- Clear visual hierarchy between instructions, code, and feedback
- Immediate, unambiguous feedback for learning reinforcement

## Typography System

**Font Families**:
- UI Text: Inter (Google Fonts) - clean, readable
- Code: JetBrains Mono (Google Fonts) - optimized for code readability
- Headings: Inter Semi-Bold/Bold

**Hierarchy**:
- Section Titles: 2xl (24px), Semi-Bold
- Exercise Titles: xl (20px), Semi-Bold
- Instructions: base (16px), Regular
- Code: sm (14px), Mono
- Helper Text: sm (14px), Regular
- Button Text: base (16px), Medium

## Layout System

**Spacing Units**: Tailwind units of 2, 4, 6, and 8 (p-2, m-4, gap-6, py-8)

**Grid Structure**:
- Desktop: 60/40 split-screen layout (instructions+editor / tests+results)
- Tablet: Stacked layout with collapsible sections
- Mobile: Single column, tab-based navigation between editor/results

**Container Widths**:
- Full application: w-full h-screen (no scroll on desktop)
- Content max-width: Constrained by split-screen panels
- Code editor: Full panel width with 4-unit padding

## Component Library

### Navigation & Progress
**Top Navigation Bar** (h-16):
- Logo/title (left)
- Progress indicator showing completed exercises (center) - e.g., "5/20 Tamamlandı"
- Topic selector dropdown (right)
- Sticky positioning for constant visibility

**Sidebar Navigation** (w-64, collapsible on mobile):
- Three main sections with expand/collapse:
  - Temel Veri Türleri (8 exercises)
  - Karar Yapıları (6 exercises)
  - Döngüler (6 exercises)
- Exercise items show status icons (✓ completed, • in progress, ○ locked)
- Active exercise highlighted with border indicator

### Main Content Area (Split-Screen)

**Left Panel - Instructions & Editor** (60% width):

**Instruction Card** (top section, flexible height):
- Exercise title and difficulty badge (Kolay/Orta/Zor)
- Clear task description in Turkish
- Example code snippets in code blocks
- Hints section (collapsible, starts collapsed)
- Spacing: p-6 between elements, p-8 card padding

**Code Editor** (bottom section, grows to fill):
- Monaco Editor integration (VS Code-style)
- Line numbers always visible
- Syntax highlighting for C#
- Font size: 14px (adjustable with +/- buttons in corner)
- Minimal chrome - focus on code

**Right Panel - Tests & Results** (40% width):

**Test Status Header** (h-12):
- "Testler Çalıştırılıyor..." / "X/Y Test Başarılı" status
- Run Tests button (primary action, always visible)
- Reset button (secondary, ghost style)

**Test Results List** (scrollable):
- Each test as a card with 4-unit spacing between
- Test name/description
- Pass/Fail indicator (checkmark/X icon with text)
- Expected vs Actual output (for failed tests, monospace font)
- Error messages displayed clearly

**Success Celebration Screen** (overlay when all tests pass):
- Large success icon/illustration
- Congratulatory message
- Next exercise button (primary CTA)
- Review code button (secondary)
- Backdrop blur on underlying content

### Action Buttons

**Primary Actions**:
- "Testleri Çalıştır" - Large, prominent (h-12, px-8)
- "Sonraki Alıştırma" - Same size as primary

**Secondary Actions**:
- "Kodu Sıfırla" - Ghost style (outline only)
- "İpucu Göster" - Text button with icon
- Height: h-10, padding: px-6

### Progress Dashboard (Separate View)

**Hero Stats Section**:
- Large metrics cards in 3-column grid
- Total exercises completed
- Current streak
- Time spent learning
- Each card: p-6, rounded corners, subtle elevation

**Topic Progress Cards** (grid-cols-1 md:grid-cols-3):
- Topic name and icon
- Progress bar with percentage
- Exercise count (completed/total)
- "Devam Et" button to resume

## Icons
**Library**: Heroicons (outline for most, solid for active states)
**Usage**:
- Status indicators: check-circle, x-circle, clock
- Navigation: chevron-right, chevron-down, bars-3
- Actions: play, arrow-path, light-bulb
- Size: 20px (w-5 h-5) for inline, 24px (w-6 h-6) for standalone

## Images
**No images needed** - This is a code-focused educational tool. Visual elements come from code syntax highlighting, icons, and clear typography. No hero images or decorative photography required.

## Interaction Patterns

**Code Execution Flow**:
1. User clicks "Testleri Çalıştır"
2. Button shows loading state (spinner icon)
3. Results appear in right panel with smooth transition
4. Failed tests expand to show details
5. Passed tests show minimal success state

**Navigation**:
- Clicking sidebar exercise switches main content
- Unsaved code triggers confirmation dialog
- "Sonraki Alıştırma" auto-saves and navigates

**Responsive Behavior**:
- Desktop: Split-screen layout
- Tablet (< 1024px): Tabs toggle between Editor/Results views
- Mobile (< 640px): Hamburger menu for sidebar, full-screen editor

## Accessibility
- Keyboard shortcuts: Ctrl+Enter to run tests, Ctrl+R to reset
- Focus indicators on all interactive elements (2px outline)
- High contrast between code and background for readability
- Screen reader labels for all icons and status indicators
- ARIA live regions for test results announcements