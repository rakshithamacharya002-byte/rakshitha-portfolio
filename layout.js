import "./globals.css";

export const metadata = {
  title: "Rakshitha M — Data Analyst",
  description:
    "Data Analyst specializing in Python, SQL, Power BI, and Tableau. Transforming complex datasets into decisions that move the needle.",
  keywords: [
    "Data Analyst",
    "Python",
    "SQL",
    "Power BI",
    "Tableau",
    "Rakshitha",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
