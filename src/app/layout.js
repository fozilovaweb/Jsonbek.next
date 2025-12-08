import "./globals.css";
export const metadata = {
  title: "Jsonbek",
  description: "Description here",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className=" container p-4 bg-secondary text-primary">
        {children}
      </body>
    </html>
  );
}
