PRIMED Online: Project Strategy & Build Specifications
1. Project Vision & Competitive Edge
PRIMED Online is a structured, hybrid English learning platform. Unlike "random" tutor marketplaces (like Preply or Cambly), PRIMED leverages an existing school ecosystem and a proven curriculum.

The Moat: Real schools, real teachers, and a 1–6 level structure across four age groups (Baby, Kids, Teens, Adults).

The Model: Subscription-first. Asynchronous self-study combined with teacher feedback and optional live group sessions.

2. The Minimum Viable Product (MVP)
The focus for V1 is the Self-Study + Submission + Feedback loop.

Core Features:
Login & Dashboard: Personalized area for students to see assigned work.

Weekly Newsletters: 2–5 pieces of content per week at specific levels.

Multimedia: Every newsletter includes audio/podcasts.

Interactive Tasks: Quizzes, Diary submissions, and Progress trackers.

Teacher Feedback: A way for teachers to write notes on newsletters and diaries.

3. Level Check System (Placement Flow)
To ensure students start in the right place, a 15-minute online assessment is required.

The 3-Part Test Structure:
Onboarding Questions: Age, school year, goals, and Eiken level.

Auto-Graded Test: 20 questions covering Vocab, Reading, Grammar, and Listening.

Output Check: One 30-second speaking clip or a short writing sample (Manual/Teacher review).

Scoring Logic:
Raw Score (0–20)	Estimated Level
0–3	Level 1
7–9	Level 2
10–12	Level 3
15–16	Level 4
19–20	Level 6
4. Target Audience & Market Strategy
The primary market is Japan-based families who value structure over casual conversation.

Primary: Parents of Kids (Elementary/Junior High) looking for visible progress.

Secondary: Teens (Eiken prep and school success).

Tertiary: Adults seeking a guided study path rather than "chatting with strangers."

5. Pricing & Revenue Model
A tiered subscription model protects profit margins by scaling with automated content while charging a premium for teacher time.

Tier	Price (Monthly)	Key Features
Free	¥0	Sample newsletter, level check, ads.
Starter	¥3,480	Full weekly newsletters, vocab/quizzes.
Plus	¥6,980	Diary correction & short voice feedback.
Live Club	¥9,800	Plus features + Weekly Group Live Classes.
Premium	¥19,800	Plus features + 2-4 Private 1:1 sessions.
6. Technical Stack & Payment System
Frontend: HTML, CSS, jQuery (Transitioning to a structured Web App).

Backend/Database: Firebase (for login, progress saving, and dashboard data).

Payments: Stripe Billing + Stripe Checkout.

Why: Supports recurring Japan-based credit cards and offers a "Customer Portal" for plan management (canceling/upgrading) without manual admin work.

7. Development Roadmap
Stage 1: Foundation (Current Goal)
Build Login, Dashboard, and Weekly Content Player.

Set up Firebase to track level/age selection.

Stage 2: Interaction
Add Diary and Speaking upload buttons.

Build a simple Teacher View to check and comment on submissions.

Stage 3: Engagement
Gamification: Streaks, badges, and completion bars.

Automated "Recommended Next Lesson" logic.

Stage 4: Scaling
Add the Live Booking system for Group Clubs.

B2B expansion (licensing the platform to kindergartens or after-school programs).

Final Recommendation: Start small. Build the Auto-graded Level Check and the Weekly Content Dashboard first. This makes the platform "real" for users immediately without needing a massive library of video lessons.

8. Database Architecture (Firebase Schema)
To make this work, your Firebase Firestore needs to be structured like this:

Users Collection
uid: Unique ID

profile: { age, schoolYear, targetLevel, currentPrimedLevel }

subscription: { planType: "Plus", status: "active", stripeId: "cus_..." }

progress: { totalPoints, streakDays, completedLessons: [id1, id2] }

Content Collection (Newsletters/Tasks)
lessonId: Unique ID

level: 1.5, 2, 3, etc.

media: { audioUrl: "...", pdfUrl: "..." }

quiz: [ { q: "Which is a dog?", options: ["cat", "dog"], correct: 1 } ]

Submissions Collection (The Feedback Loop)
submissionId: Unique ID

studentId: uid

type: "diary" or "speaking"

status: "pending" or "reviewed"

content: "Text of diary..." or "audio_url"

teacherFeedback: "Great job, but watch your verb tense..."

9. Detailed Level-Check Logic (The "Brain")
For the online test to feel "smart," use Sectional Logic:

Phase A (Filter): If the user selects "Age: Kids," pull 20 questions from the Kids_Pool.

Phase B (The Pivot): * If they get 5/5 on the first "Easy" block, skip to "Medium."

If they fail the "Easy" block, end the test early to avoid frustrating the child.

Phase C (The Result Calculation):

AutoScore (0-20) + OutputBonus (calculated after teacher review).

System Action: If AutoScore > 15, trigger a confetti animation and recommend the "Plus" or "Live" plan.

10. The Teacher Feedback Workflow (UI/UX)
This is where most platforms fail. To make it efficient for your teachers:

The "Queue": A dashboard showing only "Pending" submissions.

Quick-Comments: A "Stamp" system or "Canned Responses" (e.g., clicking a button inserts "Remember to use capital letters at the start of a sentence!").

Audio Feedback: A "Record" button directly in the teacher portal so they can speak the correction rather than typing it (faster for teachers, better for students).

11. Subscription Gatekeeping (Logic)
How to handle the "Member" experience via code:

Starter: if (user.plan == 'Starter') { show(Newsletter); hide(DiarySubmitButton); }

Plus: if (user.plan == 'Plus') { show(DiarySubmitButton); show(TeacherComments); }

Live: if (user.plan == 'Live') { show(ZoomLink); }

12. Crucial "Japan-Fit" Features
Parent Shadow Account: A login for parents to see their child's diary corrections and streaks without changing the child's progress.

Eiken Mapping: Explicitly tag lessons with "Eiken 5 level" or "Eiken 4 level." In Japan, this is the #1 metric for parents.

Offline-to-Online Bridge: A "QR Code" on physical school handouts that opens the specific newsletter/audio on the website instantly.

13. Content Inventory Strategy
Since you already have a "Large Content Base," don't upload it all as PDFs.

Convert to "Web-First": Text should be readable on a phone (mobile-responsive).

Interactive Gap-Fills: Instead of a worksheet, use drag-and-drop boxes for the newsletters.

