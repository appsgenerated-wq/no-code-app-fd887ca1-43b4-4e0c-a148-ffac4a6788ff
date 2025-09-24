# PurplePlate - Recipe Sharing App

This is a full-stack React application for a recipe sharing platform, built with a Manifest backend. It features user authentication, recipe creation with image uploads, and browsing capabilities.

## Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env.local` file in the root directory and add your Manifest backend API URL and App ID:
   ```
   VITE_API_URL=https://your-manifest-backend-url/api
   VITE_APP_ID=purple-plate
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### Features
- User registration and login.
- JWT-based authentication.
- A professional, responsive landing page.
- Protected dashboard for logged-in users.
- (Future) CRUD operations for recipes.
- (Future) Image uploads for recipes.
