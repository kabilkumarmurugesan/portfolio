<<<<<<< HEAD
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      ## Kabil Kumar Portfolio

      Modern portfolio website for a React Frontend Developer built with React 19, Vite, TypeScript, Tailwind CSS, Framer Motion, React Router, EmailJS, React Icons, and Lucide React.

      ## Features

      - Dark mode by default with persistent light mode toggle
      - Multi-page routing with lazy-loaded pages
      - Glassmorphism cards, layered gradients, and animated particle background
      - Framer Motion transitions, staggered reveals, skill bars, and counters
      - Project filtering by technology
      - Interactive career timeline
      - EmailJS-powered contact form
      - Scroll progress indicator and scroll-to-top action
      - Responsive layout optimized for mobile, tablet, and desktop

      ## Tech Stack

      - React 19
      - Vite
      - TypeScript
      - Tailwind CSS
      - Framer Motion
      - React Router
      - EmailJS
      - React Icons
      - Lucide React

      ## Getting Started

      1. Install dependencies:

      ```powershell
      npm install
      ```

      If PowerShell blocks `npm`, use:

      ```powershell
      npm.cmd install
      ```

      2. Create your environment file:

      ```powershell
      Copy-Item .env.example .env
      ```

      3. Add your EmailJS values to `.env`:

      ```env
      VITE_EMAILJS_SERVICE_ID=your_service_id
      VITE_EMAILJS_TEMPLATE_ID=your_template_id
      VITE_EMAILJS_PUBLIC_KEY=your_public_key
      ```

      4. Start the development server:

      ```powershell
      npm run dev
      ```

      5. Create a production build:

      ```powershell
      npm run build
      ```

      ## EmailJS Setup

      1. Create an EmailJS account.
      2. Add an email service.
      3. Create an email template with fields matching:
         - `name`
         - `email`
         - `subject`
         - `message`
      4. Copy the service ID, template ID, and public key into `.env`.

      ## Project Structure

      ```text
      src/
        components/
        constants/
        hooks/
        layouts/
        pages/
        styles/
        types/
        utils/
      ```

      ## Resume

      The project includes a placeholder download file at `public/Kabil-Kumar-Resume.pdf`. Replace it with the final resume before deployment.

      ## Deploying To Vercel

      1. Push the project to GitHub.
      2. Import the repository into Vercel.
      3. Set the framework preset to `Vite` if Vercel does not detect it automatically.
      4. Add the environment variables from `.env` in the Vercel project settings.
      5. Deploy.

      Recommended Vercel settings:

      - Build command: `npm run build`
      - Output directory: `dist`
      - Install command: `npm install`

      ## Notes

      - Replace placeholder social links, email address, demo URLs, GitHub URLs, and resume file with final personal details.
      - The contact form will show a configuration message until valid EmailJS credentials are added.
=======
# portfolio
portfolio
>>>>>>> c43cd8e3a951a63210ab3370f9a27b2ebd278191
