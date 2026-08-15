# Portfolio Structure Guide

## 📁 Updated Folder Structure

```
my-portfolio/
├── src/
│   ├── components/        # React components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Skills.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/             # Static data and content
│   │   ├── portfolio.js  # Portfolio data, skills, experiences, projects
│   │   └── navigation.js # Navigation items
│   ├── hooks/            # Custom React hooks (for future use)
│   ├── utils/            # Utility functions (for future use)
│   ├── assets/           # Images, fonts, etc.
│   ├── App.jsx          # Main App component
│   ├── App.css
│   ├── index.css        # Global styles with Tailwind
│   └── main.jsx
├── public/              # Static public files
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── package.json
└── README.md
```

## 🎨 Features Implemented

### Components
- **Navbar**: Responsive navigation with mobile menu
- **Hero**: Beautiful landing section with animations
- **Skills**: Organized skill categories with cards
- **Experience**: Timeline of professional experience
- **Projects**: Featured project showcase with links
- **Contact**: Contact form and contact information
- **Footer**: Complete footer with links and social media

### Technologies Used
- **React 19** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

### Design Features
- Fully responsive (mobile, tablet, desktop)
- Smooth animations and transitions
- Gradient text and backgrounds
- Dark mode ready (Tailwind dark mode configured)
- Custom scrollbar styling
- Smooth scroll behavior
- Beautiful hover effects

## 🔧 How to Customize

### 1. Update Portfolio Data
Edit `src/data/portfolio.js` to customize:
- Your name, title, and description
- Email, phone, and location
- Social media links
- Skills and categories
- Experience entries
- Projects

### 2. Update Navigation
Edit `src/data/navigation.js` to add/remove navigation items

### 3. Customize Colors
Edit `tailwind.config.js` to change color scheme:
```js
theme: {
  extend: {
    colors: {
      primary: '#your-color',
      secondary: '#your-color',
    },
  },
},
```

### 4. Add Images
- Place images in `src/assets/`
- Update project images in `src/data/portfolio.js`
- Update portfolio image paths

### 5. Form Submission
Update the `Contact.jsx` component to integrate with:
- Email service (Emailjs, Sendgrid)
- Backend API
- Form service (Formspree)

## 🚀 Running the Project

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview build
npm run preview

# Lint code
npm lint
```

## 📝 Customization Checklist

- [ ] Update `portfolioData` in `src/data/portfolio.js`
- [ ] Add your profile image to `src/assets/`
- [ ] Update project images and details
- [ ] Add your experience entries
- [ ] Update skills list
- [ ] Add social media links
- [ ] Configure contact form submission
- [ ] Update colors in `tailwind.config.js`
- [ ] Test responsive design
- [ ] Deploy to hosting (Vercel, Netlify, etc.)

## 📦 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run lint     # Run ESLint
npm run preview  # Preview production build
```

## 🎯 Next Steps

1. **Customize Data**: Update `src/data/portfolio.js` with your information
2. **Add Images**: Place your profile image and project screenshots in `src/assets/`
3. **Setup Form**: Integrate contact form with an email service
4. **Deploy**: Push to GitHub and deploy using Vercel or Netlify

## 🔗 Useful Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React Icons](https://lucide.dev)
- [Vite Documentation](https://vitejs.dev)

## 💡 Tips

- Components use Framer Motion for smooth animations
- All components are fully responsive
- Use semantic HTML for better accessibility
- Test on real devices and browsers
- Optimize images before adding them
- Keep component files organized
- Use meaningful commit messages

---

**Created**: 2026
**Version**: 1.0.0
**Last Updated**: May 3, 2026
