import './globals.css';

export const metadata = {
  title: 'Resume Intelligence Workflow',
  description: 'Turn unstructured resumes into clear, structured candidate profiles.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f6f8f4',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
