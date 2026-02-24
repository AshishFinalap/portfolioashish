# Portfolio Instructions

Congratulations on your new portfolio! Here are the steps to get it fully live and personalized.

## 1. Installation
Run the following command in the project root:
```bash
npm install
```

## 2. Running Locally
To start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to see the result.

## 3. Customization

### Add Your Resume
- Place your resume PDF file in the `public/` folder.
- Rename it to `resume.pdf`.
- The "Download Resume" button in the Hero section is already linked to `/resume.pdf`.

### Social & CP Links
- Go to `src/lib/data.ts`.
- Update the `socials` object with your actual GitHub, LinkedIn, and Codeforces URLs.
- Update `projects` with your project-specific GitHub repo links.

### Contact Form (EmailJS)
To make the contact form work:
1. Create an account at [EmailJS](https://www.emailjs.com/).
2. Create am Email Service and an Email Template.
3. In `src/components/Contact.tsx`, uncomment the `emailjs.sendForm` block and replace the placeholders with your:
   - `YOUR_SERVICE_ID`
   - `YOUR_TEMPLATE_ID`
   - `YOUR_PUBLIC_KEY`

## 4. Deployment to Vercel
1. Push your code to a GitHub repository.
2. Go to [Vercel](https://vercel.com/) and click "New Project".
3. Import your repository.
4. Vercel will automatically detect Next.js and deploy it.
5. Done!

## 5. Favicon
- Replace `public/favicon.ico` with your own icon to change the browser tab icon.

## Project Structure
- `src/app`: Layouts and pages.
- `src/components`: Reusable UI components.
- `src/lib`: Logic, utilities, and your personal data.
- `public`: Static assets like images and your resume.
