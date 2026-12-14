# SalonBook – Client

SalonBook is a modern salon appointment booking platform that allows customers to explore salon services, manage their profiles, and book appointments online. The client application provides a responsive and user-friendly interface for customers and administrators.

## Important Features

- **User Authentication:** Secure registration and login using Better Auth.
- **Google Authentication:** Sign in using a Google account.
- **Customer Dashboard:** View and manage appointments.
- **Service Browsing:** Explore salon services, prices, descriptions, and durations.
- **Appointment Booking:** Book salon services online.
- **Profile Management:** Update personal information and upload profile pictures.
- **Online Payments:** Integrated Stripe checkout for appointment payments.
- **Admin Dashboard:** Manage customers, services, appointments, and transactions.
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.
- **Role-Based Interface:** Separate customer and administrator experiences.

## Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Axios
- Better Auth
- Lucide React
- Stripe Checkout

## Installation Instructions

### Prerequisites

- Node.js (LTS recommended)
- npm
- Git

### Clone the Repository

```bash
git clone https://github.com/liliputdev/client.git
```

### Navigate to the Project Directory

```bash
cd client
```

### Install Dependencies

```bash
npm install
```

## How to Run the Project Locally

Create a `.env.local` file in the client root directory.

Add the required environment variable:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Start the development server:

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

Make sure the backend server is running before using application features that require API access.

## Required Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Backend API base URL |

## Live Website

https://salonbook-kohl.vercel.app

## Repository Links

- **Client Repository:** https://github.com/liliputdev/client
- **Server Repository:** https://github.com/liliputdev/server
