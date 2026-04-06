export const metadata = {
  title: "Lab 6 Terraform Demo",
  description: "Web app deployed via Vercel and managed by Terraform"
};

export default function RootLayout({ children }) {
  return (
    <html lang="uk">
      <body style={{ margin: 0, fontFamily: "Segoe UI, Arial, sans-serif", background: "#f6f8fb", color: "#101828" }}>
        {children}
      </body>
    </html>
  );
}
