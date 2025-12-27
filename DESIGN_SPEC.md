# ADHD Planner - UX/UX Deep Dive

This document captures the comprehensive UX/UI design specifications for the ADHD Planner application.

## 🎯 CORE DESIGN PRINCIPLES

Before diving into flows, these principles guide every pixel:

1. **The 3-Second Rule**: Any action must be completable in 3 seconds or less, or the ADHD brain will abandon it
2. **Visual Hierarchy on Steroids**: Only 1-2 things can demand attention at once
3. **Forgiveness by Design**: Every action is reversible, nothing feels permanent/scary
4. **Progress Over Perfection**: Show what's done, not what's left undone
5. **Ambient Calm**: Reduce visual noise that causes overwhelm

## 🎨 VISUAL DESIGN SYSTEM

### Color Psychology for ADHD
- **Primary**: Soft teal/blue (#4ECDC4) - calming but energizing
- **Success**: Warm gold (#FFD93D) - dopamine hit without aggression  
- **Neutral**: Warm grays (#F8F9FA) - not sterile white
- **Danger**: NEVER RED - use gentle amber (#FFB84D) for "needs attention"
- **Text**: Charcoal (#2D3436) - not harsh black

### Typography
- **Primary Font**: Inter or SF Pro - high legibility, friendly
- **Size**: Larger than typical (18px minimum for body text)
- **Weight**: Medium as default (not light - harder to read)
- **Spacing**: 1.6-1.8 line height (breathing room)

### Motion Design
- **Smooth 60fps animations** (jank triggers anxiety)
- **300-400ms transitions** (fast enough to feel snappy)
- **Haptic feedback** on all key actions (physical confirmation)
- **Gentle micro-animations** for success moments

## 📱 KEY FLOWS IMPLEMENTED

### FLOW #1: TASK CAPTURE (The Make-or-Break Flow)

**Implementation**: `VoiceCaptureModal.tsx`

This is where most apps lose ADHD users. Must be INSTANT.

**Entry Points**:
- Floating action button (always visible, gently pulsing)
- One tap to activate

**Voice Capture States**:
1. **Listening State**: 
   - Animated microphone icon
   - Real-time transcription display
   - Animated waveform (shows it's working)
   - "Done Speaking" button

2. **Processing State**:
   - "Got it! Processing..." message
   - Spinning animation
   - 1-2 second AI processing

3. **Confirming State**:
   - Shows parsed task details
   - Due date, estimated time, priority
   - "Looks Good" or "Edit" options
   - Editable immediately if wrong

4. **Success State**:
   - "Added!" confirmation
   - Gentle confetti animation
   - 1.5 second celebration
   - Auto-dismisses with "Add Another" option

**AI Parsing Features**:
- Detects natural language dates ("tomorrow", "Friday", "next week")
- Infers priority from keywords
- Estimates time based on task complexity
- Auto-tags common task types (email, call, meeting, etc.)

### FLOW #2: THE "WHAT NOW?" VIEW (Daily Driver)

**Implementation**: `NowView.tsx`

The home screen that opens to **exactly what you need right now**.

**Adaptive Display**:
- **Greeting** based on time of day (morning/afternoon/evening)
- **Energy indicator** with emoji and label
- **3 tasks maximum** visible (prevents overwhelm)
- **Smart filtering** based on:
  - Current energy level
  - Time of day
  - Task priority and due dates
  - Past completion patterns

**Key Elements**:
- Time estimates (reality-adjusted based on history)
- Visual priority indicators (colored left borders)
- Quick complete button (one tap)
- "Show different tasks" escape hatch

**Energy-Aware Suggestions**:
- **Full energy**: Complex, high-priority tasks
- **Good energy**: Medium tasks, creative work
- **Meh energy**: Light tasks, reviews, simple updates
- **Drained**: Easy, mindless tasks, or break suggestions

**Contextual Tips**:
- Shows insights about your patterns
- Suggests best focus times
- Explains why certain tasks are shown

### FLOW #3: CRISIS MODE (When Everything Feels Like Too Much)

**Implementation**: `CrisisModeView.tsx`

One tap from anywhere gets you here.

**Crisis Mode Features**:
- **Full-screen takeover** with calming gradient background
- **Maximum 3 tasks** (brain can't handle more in crisis)
- **Numbered sequence** (1, 2, 3) - removes decision-making
- **Emphasized borders** (focus attention)
- **Direct action buttons** ("Do this first", "Then this", "Finally this")
- **Reassuring language** ("everything else can wait")
- **Clear exit** button (not trapped)

**Task Selection Logic**:
- Urgent priority tasks first
- Overdue tasks
- High-priority with near deadlines
- Sorted by urgency, then due date

### FLOW #4: PROGRESS VIEWS (Celebrating Wins)

**Implementation**: `ProgressView.tsx`

Most apps show what's NOT done. We show what IS.

**Statistics Displayed**:
- **Today's completions** (large, prominent)
- **Current streak** with flame emoji
- **This week count**
- **Total time focused** (in hours)

**Weekly Pattern Visualization**:
- Bar chart showing completions per day
- Days of the week labeled
- Animated bars growing from bottom
- Completion rate percentage

**Positive Framing**:
- "Look at what you've accomplished!"
- Percentage-based achievements (80% sounds great!)
- Insights about patterns ("You complete 2.3x more tasks when...")
- Celebration cards for streaks

**Streak System**:
- Forgiving (2-day minimum, not 30-day perfection)
- Visual celebration for 3+ day streaks
- "You're building momentum!" encouragement

### FLOW #5: ENERGY CHECK-IN (Building Intelligence)

**Implementation**: `EnergyCheckIn.tsx`

The app needs to learn YOUR patterns.

**Check-In Interface**:
- **4-option scale**: Full 🔋, Good 💪, Meh 😐, Drained 😴
- **Emoji-first** (faster than reading)
- **Skippable** (AI guesses from past patterns)
- **Quick processing** ("Adjusting your day...")
- **Immediate response** (confirms it matters)

**When It Appears**:
- Optional morning check-in
- Once per day maximum
- Shows on first visit each day
- 2-second delay after app opens

**Learning Features**:
- Tracks energy by time of day
- Identifies best focus times
- Adapts task suggestions
- Builds personalized patterns

## 🎨 MICRO-INTERACTIONS (The Magic Sauce)

### Task Completion Animation
1. Check mark fills with gold color (100ms)
2. Gentle haptic pulse (on mobile)
3. Task card shrinks slightly (200ms)
4. Confetti burst from task (300ms)
5. Task fades gracefully (400ms)
6. Next task slides up smoothly (500ms)
Total: 500ms of pure dopamine

### Floating Action Button
- Gentle pulsing animation (shadow)
- Scales up on hover (1.1x)
- Scales down on tap (0.9x)
- Always visible in bottom-right corner
- Mic icon for voice capture

### Energy Indicator
- Large emoji display
- Color-coded text labels
- Smooth transitions between states

## 📱 NAVIGATION STRUCTURE

**Bottom Navigation (4 Tabs)**:
1. **Now** (Target icon) - Default view, adaptive task list
2. **All** (List icon) - Full task list (placeholder)
3. **Progress** (TrendingUp icon) - Stats and insights
4. **More** (Settings icon) - Settings (placeholder)

**Design Decisions**:
- "Now" is default (opens to action, not browsing)
- Simple icons + labels (no guessing)
- 4 tabs only (ADHD-friendly limit)
- Active tab highlighted with primary color

## 🛠️ COMPONENT ARCHITECTURE

### Core UI Components

**Button** (`/components/ui/Button.tsx`)
- Variants: primary, secondary, ghost, danger
- Sizes: sm, md, lg
- Icon support
- Full-width option
- Framer Motion animations
- Disabled state handling

**Card** (`/components/ui/Card.tsx`)
- Variants: default, outlined, elevated
- Padding options: none, sm, md, lg
- Interactive mode with hover/tap animations
- Supports both motion.div and regular div

**FloatingActionButton** (`/components/ui/FloatingActionButton.tsx`)
- Fixed positioning (bottom-right)
- Pulsing shadow animation
- Hover and tap states
- Mic icon for voice capture

**EnergyIndicator** (`/components/ui/EnergyIndicator.tsx`)
- 4 energy levels with emojis
- Color-coded labels
- Optional label display

### Task Components

**TaskCard** (`/components/task/TaskCard.tsx`)
- Priority color-coded left border
- Time estimate display
- Due date display
- Tag display
- Quick complete button
- Reschedule warning (after 2+ reschedules)
- Interactive hover/tap states

## 🧠 AI & INTELLIGENCE FEATURES

### Natural Language Understanding (`/lib/ai/taskParser.ts`)

**Date Detection**:
- "today" → Today at 5 PM
- "tomorrow" → Tomorrow at 5 PM
- "Friday" / "this Friday" → Next Friday at 5 PM
- "next week" → One week from today
- "this weekend" → Next Saturday at 10 AM

**Priority Inference**:
- **Urgent**: "urgent", "asap", "immediately", "critical", "emergency"
- **High**: "important", "high priority", "must", "need to", "deadline"
- **Medium**: "should", "need", "want to" (default)
- **Low**: "maybe", "sometime", "eventually", "when I can"

**Energy Level Inference**:
- **Full**: "deep work", "complex", "difficult", "challenging", "focus"
- **Good**: "write", "plan", "organize", "create", "design"
- **Meh**: "review", "check", "respond", "update", "simple"
- **Drained**: "easy", "quick", "simple", "mindless", "organize"

**Time Estimation**:
- **5 min**: "quick", "brief", "fast"
- **15 min**: "short", "simple" (default)
- **30 min**: "medium", "normal"
- **60 min**: "long", "detailed", "thorough"
- **120 min**: "complex", "comprehensive", "deep"

**Auto-Tagging**:
- email, call, meeting, work, personal, health, shopping, finance

**Subtask Suggestions**:
- Email tasks → Find address, Draft, Review & send
- Presentation → Outline, Design, Content, Practice
- Report → Gather info, Outline, Draft, Edit
- Meeting → Set agenda, Invite, Prepare materials

### Pattern Learning

**Energy Store** (`/stores/energyStore.ts`):
- Tracks check-ins with timestamps
- Identifies best focus times (top 2 hours)
- Predicts energy by hour
- Learns individual patterns over time

**Stats Store** (`/stores/statsStore.ts`):
- Daily/weekly/monthly completion counts
- Streak tracking with forgiveness
- Total focused time
- Weekly completion patterns
- Insights generation

## 🎯 FUTURE ENHANCEMENTS

### Planned Features
- [ ] All Tasks view with filtering and search
- [ ] Task detail modal with full editing
- [ ] Subtask breakdown interface
- [ ] Calendar integration
- [ ] Customizable themes
- [ ] Settings panel
- [ ] Notification system
- [ ] Pomodoro timer integration
- [ ] Task sharing/collaboration
- [ ] Habit tracking
- [ ] Export/backup functionality
- [ ] Mobile apps (iOS/Android with React Native)

### Advanced AI Features
- [ ] Smart deadline suggestions
- [ ] Task duration learning (actual vs. estimated)
- [ ] Workload balancing
- [ ] Burnout detection
- [ ] Personalized productivity insights
- [ ] Natural language task editing
- [ ] Voice commands for task management

## 🔔 NOTIFICATION STRATEGY

### Philosophy
- **Default: OFF** (user opts IN, not out)
- **Smart timing** (never during focus sessions)
- **Gentle language** (supportive, not demanding)
- **Actionable** (can complete from notification)

### Notification Types (Not Yet Implemented)

**Morning Prompt (9am)**:
> ☀️ Good morning! You usually have focus energy now.  
> Ready to tackle that email? →

**Energy Reminder (2pm)**:
> 😌 Low energy time! Want a light task or a break? →

**Evening Check-in**:
> 💭 How'd today go?  
> [Good!] [Meh] [Rough]

**Never Send**:
- ❌ "You have 17 overdue tasks!"
- ❌ "Don't forget to..."
- ❌ "You missed your deadline"
- ❌ Multiple notifications per hour

## 📚 RESEARCH FOUNDATIONS

This design is based on ADHD-specific research and principles:

### ADHD Brain Characteristics Addressed
- **Working memory challenges** → Visual cues, minimal steps
- **Executive function difficulties** → Pre-made decisions, smart defaults
- **Time blindness** → Realistic estimates, visual deadlines
- **Dopamine seeking** → Immediate rewards, celebrations
- **Rejection sensitivity** → No shame language, forgiveness
- **Hyperfocus/crashes** → Energy tracking, break reminders
- **Decision paralysis** → Limited choices, clear priorities

### Design Psychology
- **Cognitive load reduction** → One focus point at a time
- **Positive reinforcement** → Celebration > punishment
- **Intrinsic motivation** → Progress tracking, insights
- **Environmental design** → Calm colors, smooth animations
- **Feedback loops** → Immediate confirmation, haptics

## 🎨 ACCESSIBILITY FEATURES

### Built-In (Current)
- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- High contrast text (WCAG AA compliant)
- Large, clear typography (18px minimum)
- Generous tap targets (minimum 44x44px)

### Planned
- [ ] Screen reader optimization
- [ ] Keyboard shortcuts for power users
- [ ] Voice control for all actions
- [ ] Reduced motion mode
- [ ] High contrast themes
- [ ] Text size controls
- [ ] Focus indicators

---

**Made with ❤️ for the beautifully chaotic ADHD brain**

This design respects that ADHD isn't a deficit of attention—it's a difference in how attention works.
