import "./globals.css";

export const metadata = {
  title: "SportFit Gym",
  description: "Сучасний спортивний зал для тренувань та здорового способу життя.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}