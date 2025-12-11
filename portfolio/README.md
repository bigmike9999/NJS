# Next.js Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS. This project showcases a complete portfolio with multiple pages, components, and styling.

## Features

✨ **Modern Design**: Clean and professional interface with gradient elements
📱 **Responsive Layout**: Fully responsive design that works on all devices
🎨 **Tailwind CSS**: Utility-first CSS framework for styling
⚡ **Next.js App Router**: File-based routing for easy page management
🖼️ **Image Optimization**: Built-in Next.js Image component support
⌨️ **TypeScript**: Type-safe code for better development experience
📄 **Multiple Pages**: Home, About, Projects, and Contact pages
✉️ **Contact Form**: Working contact form with validation
🔗 **Navigation**: Dynamic navbar with active route highlighting
🎯 **Component-Based**: Reusable components for better maintainability

## Pages

### 1. Home Page (`/`)
- Hero section with call-to-action buttons
- Featured projects preview
- Call-to-action section
- Links to other sections

### 2. About Page (`/about`)
- Personal introduction
- Statistics section
- Skills categorized by type
- Experience timeline
- Education information

### 3. Projects Page (`/projects`)
- Grid of project cards
- Project descriptions
- Technology tags
- Links to project repositories
- Call-to-action for collaboration

### 4. Contact Page (`/contact`)
- Contact form with validation
- Contact information
- Location details
- Social media links
- Availability information

## Project Structure

```
portfolio/
├── app/
│   ├── about/
│   │   └── page.tsx              # About page
│   ├── projects/
│   │   └── page.tsx              # Projects page
│   ├── contact/
│   │   └── page.tsx              # Contact page
│   ├── layout.tsx                # Root layout with navbar and footer
│   ├── page.tsx                  # Home page
│   └── globals.css               # Global styles
├── components/
│   ├── Navbar.tsx                # Navigation component
│   ├── Footer.tsx                # Footer component
│   ├── ProjectCard.tsx           # Project card component
│   └── SkillCard.tsx             # Skill card component
├── public/
│   ├── images/                   # Project and profile images
│   └── [other static files]
├── styles/                       # Additional CSS modules if needed
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Project dependencies
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd portfolio
```

2. Install dependencies (already done):
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Customization

### Update Personal Information

1. **Home Page** (`app/page.tsx`):
   - Update hero section text
   - Change featured projects

2. **About Page** (`app/about/page.tsx`):
   - Update bio and introduction
   - Modify skill categories and skills
   - Update experience and education

3. **Projects Page** (`app/projects/page.tsx`):
   - Add your actual projects
   - Update project descriptions
   - Change technology tags

4. **Contact Page** (`app/contact/page.tsx`):
   - Update contact email
   - Change phone number
   - Update location
   - Add social media links

### Update Styling

The project uses Tailwind CSS. Customize the look by:

1. Modifying the `tailwind.config.ts` file for theme changes
2. Editing component classes directly
3. Adding CSS modules in the `styles/` directory if needed

### Add Images

1. Place images in the `public/images/` directory
2. Import and use them in components with Next.js Image component:
```tsx
import Image from 'next/image';

<Image
  src="/images/your-image.jpg"
  alt="Description"
  width={300}
  height={200}
/>
```

## Components

### Navbar
Dynamic navigation component with active route highlighting.

### Footer
Footer with links and copyright information.

### ProjectCard
Reusable component for displaying project information with technologies and links.

### SkillCard
Component for displaying skill categories.

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect Next.js and configure the build settings
5. Click Deploy

### Deploy to Other Platforms

The project can also be deployed to:
- Netlify
- GitHub Pages
- AWS Amplify
- Any Node.js hosting provider

Build command: `npm run build`
Start command: `npm run start`

## Technologies Used

- **Next.js 15+** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **React 19+** - UI library
- **Node.js** - JavaScript runtime

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- ⚡ Optimized images with Next.js Image component
- 🚀 Server-side rendering for better SEO
- 📦 Code splitting and lazy loading
- 🎯 Fast page navigation with client-side routing

## SEO

The project includes:
- Meta tags in layout
- Proper heading hierarchy
- Alt text for images
- Semantic HTML

## Form Handling

The contact form currently logs data to the console. To make it fully functional:

1. **Option 1**: Use a service like Formspree or EmailJS
2. **Option 2**: Create a backend API to handle emails
3. **Option 3**: Use Vercel Edge Functions

## Future Enhancements

- [ ] Add blog section with MDX support
- [ ] Implement dark mode toggle
- [ ] Add animation effects
- [ ] Create admin dashboard
- [ ] Add testimonials section
- [ ] Implement analytics
- [ ] Add CMS integration
- [ ] Multi-language support

## License

This project is open source and available under the MIT License.

---

**Happy coding!** 🚀
