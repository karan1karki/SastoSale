import { createRoot } from 'react-dom/client'
import { createInertiaApp } from '@inertiajs/react'

// main.tsx
createInertiaApp({
  resolve: (name) => {
    const pages = import.meta.glob('./Pages/**/*.{tsx,jsx}', { eager: true });
    
    const page = pages[`./Pages/${name}.tsx`] || pages[`./Pages/${name}.jsx`];
    
    if (!page) {
      throw new Error(`Component "${name}" could not be found in ./Pages/. Check file extension and casing.`);
    }
    
    return page;
  },
  setup({ el, App, props }) {
    createRoot(el).render(<App {...props} />)
  },
})