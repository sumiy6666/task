import { Suspense } from 'react';
import { unstable_rethrow } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { SignInNotice } from '@/components/layout/SignInNotice';
import { getCurrentUser, isDiscourseConfigured, isSignInEnabled } from '@/lib/discourse';
import { Footer } from '@/components/layout/Footer';
import { loadMenu, loadNextEvent } from '@/lib/discourse/lists';
import { Nunito_Sans } from "next/font/google";
import "./globals.css";

// The site font is Avenir (see globals.css). Avenir is a paid font that is
// not on Windows or Android, so Nunito Sans, the closest free match, stands
// in until Avenir is installed or its files are added to public/fonts/avenir.
const avenirStandIn = Nunito_Sans({
  variable: "--font-avenir-stand-in",
  subsets: ["latin"],
});

export const metadata = {
  title: "AV COMMUNITY",
  description: "Connect, learn and grow with professionals around the world.",
};

export default async function RootLayout({ children }) {
  // A Discourse outage should not take the whole site down with it.
  const user = await getCurrentUser().catch((error) => {
    // A rejected sign-in key redirects to sign in again; let that through.
    unstable_rethrow(error);
    console.error('Could not load the signed-in member', error);
    return null;
  });

  // The side menu (signed in) and the footer's next event, from the forum.
  const [menu, nextEvent] = await Promise.all([user ? loadMenu() : null, loadNextEvent()]);

  return (
    // Browser extensions (Grammarly, password managers, ...) add attributes to
    // <html> and <body> before React loads; ignore those differences here.
    // This only covers these two tags' own attributes, not their children.
    <html lang="en" className={avenirStandIn.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Header user={user} canSignIn={isSignInEnabled()} live={isDiscourseConfigured()} menu={menu} />
        <Suspense fallback={null}>
          <SignInNotice />
        </Suspense>
        {children}
        <Footer nextEvent={nextEvent} />
      </body>
    </html>
  );
}
