# Real Estate Platform Blueprint

This document is the fixed reference for how we build the product step by step.

## Product Phases

1. Marketing website
2. Authentication
3. User app area
4. Realtor app area
5. Admin app area
6. Property data and search
7. Messaging, saved homes, and booking flows

## Roles

- Guest: visits the public website
- User: browses listings, saves homes, sends inquiries, manages profile
- Realtor: manages assigned properties and client inquiries
- Admin: manages platform users, properties, realtors, and system content

## Auth Flow

```mermaid
flowchart TD
    A[Visitor lands on public site] --> B{Has account?}
    B -- No --> C[Sign up]
    B -- Yes --> D[Login]

    C --> E[Choose role or default to user]
    E --> F[Create account]
    F --> G[Verify email or phone later]
    G --> H[Profile setup]

    D --> I{Role check}
    H --> I

    I -- User --> J[/app/user/dashboard/]
    I -- Realtor --> K[/app/realtor/dashboard/]
    I -- Admin --> L[/app/admin/dashboard/]

    J --> M[Browse listings]
    J --> N[Save homes]
    J --> O[Send inquiry]
    J --> P[Edit profile]

    K --> Q[Manage assigned properties]
    K --> R[Respond to inquiries]
    K --> S[Manage profile]

    L --> T[Manage all users]
    L --> U[Manage all properties]
    L --> V[Manage realtors]
    L --> W[Platform settings]
```

## App Structure

Recommended route structure:

```mermaid
flowchart TD
    A[app/] --> B[(public)]
    A --> C[auth]
    A --> D[user]
    A --> E[realtor]
    A --> F[admin]
    A --> G[api]

    B --> B1[page.tsx home]
    B --> B2[listings/page.tsx]
    B --> B3[listings/[slug]/page.tsx]
    B --> B4[about/page.tsx]
    B --> B5[contact/page.tsx]

    C --> C1[login/page.tsx]
    C --> C2[signup/page.tsx]
    C --> C3[forgot-password/page.tsx]

    D --> D1[dashboard/page.tsx]
    D --> D2[listings/page.tsx]
    D --> D3[saved/page.tsx]
    D --> D4[inquiries/page.tsx]
    D --> D5[profile/page.tsx]

    E --> E1[dashboard/page.tsx]
    E --> E2[properties/page.tsx]
    E --> E3[inquiries/page.tsx]
    E --> E4[clients/page.tsx]
    E --> E5[profile/page.tsx]

    F --> F1[dashboard/page.tsx]
    F --> F2[properties/page.tsx]
    F --> F3[users/page.tsx]
    F --> F4[realtors/page.tsx]
    F --> F5[settings/page.tsx]

    G --> G1[auth/...]
    G --> G2[properties/...]
    G --> G3[inquiries/...]
    G --> G4[users/...]
```

## Folder Pattern

Recommended component structure:

```text
components/
  home/
  auth/
  listings/
  dashboard/
  realtor/
  admin/
  shared/
```

Recommended lib structure:

```text
lib/
  auth/
  db/
  services/
  validations/
  constants/
  helpers/
```

## Data Model Direction

Main entities we will likely need:

- `users`
- `profiles`
- `properties`
- `property_images`
- `saved_properties`
- `inquiries`
- `realtors`
- `appointments`

## First Build Order

We should build in this order:

1. Clean route structure
2. Auth pages UI
3. Dashboard layouts for `user`, `realtor`, and `admin`
4. Listings pages
5. Property detail page
6. Saved properties
7. Inquiry/contact flow
8. Profile settings

## Current Progress

Completed so far:

- Public landing page redesign with component-based sections
- Shared public navigation and footer
- Public marketing pages:
  - `/`
  - `/listings`
  - `/listings/[slug]`
  - `/portfolio`
  - `/markets`
  - `/services`
  - `/book-call`
- Auth entry pages:
  - `/auth/login`
  - `/auth/signup`
  - `/auth/help`
- Buyer onboarding page:
  - `/onboarding/buyer`
- User app pages:
  - `/user/dashboard`
  - `/user/listings`
  - `/user/listings/[slug]`
  - `/user/markets`
  - `/user/saved`
  - `/user/inquiries`
  - `/user/messages`
  - `/user/profile`
- Public agent discovery:
  - `/agents`
  - `/agents/[slug]`
- Realtor app pages:
  - `/realtor/dashboard`
  - `/realtor/properties`
  - `/realtor/properties/[slug]`
  - `/realtor/inquiries`
  - `/realtor/messages`
  - `/realtor/calls`
  - `/realtor/clients`
  - `/realtor/profile`
- Admin app pages:
  - `/admin/dashboard`
  - `/admin/properties`
  - `/admin/properties/[slug]`
  - `/admin/users`
  - `/admin/realtors`
  - `/admin/realtors/[slug]`
  - `/admin/settings`
- Public-to-auth gating for protected actions
- Framer Motion added across public pages and auth entry flow
- Signup flow split into buyer vs realtor onboarding
- Buyer signup simplified for identity-first onboarding
- Realtor signup expanded with business-specific fields
- Password visibility toggles added to login and signup
- User app shell added with proper navigation
- Legacy typo routes now redirect to correct user routes
- `sonner` installed and root toaster added for app-wide feedback
- Temporary localStorage-based auth is active for testing
- Public header and user app shell now have mobile-first navigation patterns
- User saved homes, market, and inquiry pages now show listing imagery and references
- Buyer property detail now has galleries, agent ownership, and contact options
- Buyer inquiries and messages now support stronger conversation flows
- Floating AI assistant now opens a dedicated chat-style helper modal
- Realtor workspace now has its own protected shell and role-aware pages
- Admin workspace now has its own protected shell and management surfaces
- Realtor pages now include stronger action-ready management states
- Public and private listings now have working client-side filter controls
- Admin and realtor action buttons now land on real frontend pages instead of placeholders
- Shared text clamping was added to stop card copy and labels from spilling outside layouts

## Next Pages To Build

Recommended next page order from here:

1. Real auth backend and protected route logic
2. Buyer verification / KYC logic wiring
3. Booking and inquiry submission flows
4. Full threaded messaging with unread state
5. Backend wiring for realtor/admin action pages
6. Expand toast coverage as real actions are connected
7. Backend data integration for admin moderation tools

Why this order:

- the public, buyer, realtor, and admin foundations are now in place
- auth and route protection should come after the core page structure exists
- toast feedback should be added once real form and action logic is connected

## Pending Work

Still pending or needing cleanup:

- Connect buyer verification / KYC-style onboarding logic
- Add real authentication backend
- Add Google auth backend integration
- Add role-based redirects after signup/login
- Add route guards for user, realtor, and admin areas
- Connect real property data source
- Build booking and inquiry submission flows
- Build realtor listing-management create/edit/update tools with persisted data
- Build full AI assistant backend and verified knowledge retrieval
- Clean remaining legacy route naming issues in existing folders

## Current Route Gaps

Core route gaps for frontend are now closed. Remaining gaps are mostly backend/API and workflow wiring.

## Important Notes Before We Start

- Keep public pages separate from private dashboards
- Use layouts for dashboard shells
- Do not mix user, realtor, and admin pages in the same UI folder
- Build auth once, then reuse session checks everywhere
- Add role-based protection before deep feature work

## Current Repo Notes

Current folders already exist for:

- `app/auth`
- `app/user`
- `app/realtor`
- `app/admin`

Before building features, we should later clean these:

- `app/user/dashbaord` now redirects to `app/user/dashboard`
- `app/user/listing` now redirects to `app/user/listings`

We do not need to fix them in this step unless you want to start the route cleanup now.

## Notification Direction

- `sonner` is installed and mounted at the app root
- Current placeholder auth actions already use toast feedback
- Temporary local auth writes to localStorage so flows can be tested before backend auth exists
- Next we should extend toast usage to:
  - login and signup feedback
  - saved-home actions
  - inquiry submission confirmations
  - onboarding completion messages
