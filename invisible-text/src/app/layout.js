import './globals.css';

import Script from "next/script";

export const metadata = {
  metadataBase: new URL("https://invisiblemsg.com"),

  title: "Invisible Text Generator",

  description:
    "Copy and paste invisible blank text easily for WhatsApp, Instagram, and more.",

  icons: {
    icon: "/favicon.ico",
  },

  verification: {
    google: "5W23DaykmhbGSlq5ZSEIGHNed88kBaaJfHS-54xVHYc",
  },

  openGraph: {
    title: "Invisible Text Generator",

    description:
      "Copy and paste invisible blank text easily for WhatsApp, Instagram, Discord, PUBG, Freefire, and more.",

    url: "https://invisiblemsg.com",

    siteName: "InvisibleMsg",

    type: "website",

    images: [
      {
        url: "/Logo.webp",
        width: 1200,
        height: 630,
        alt: "Invisible Text Generator",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Invisible Text Generator",

    description:
      "Copy and paste invisible blank text easily for WhatsApp, Instagram, and more.",

    images: ["/Logo.webp"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-black">

        {/* Google AdSense */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7312405592713142"
          crossOrigin="anonymous"
        ></script>
     
     

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-K74BM4WYVQ"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag() {
              dataLayer.push(arguments);
            }
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', 'G-K74BM4WYVQ', {
              send_page_view: true
            });
          `}
        </Script>

        {/* Ahrefs Analytics */}
        <script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="YLHB9YudWa9Nip+9cmmqWw"
          async
        ></script>

        {/* OneSignal Web Push Notifications */}
        <Script
          src="https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js"
          strategy="afterInteractive"
        />

        <Script id="onesignal-init" strategy="afterInteractive">
          {`
    window.OneSignalDeferred = window.OneSignalDeferred || [];
    OneSignalDeferred.push(async function(OneSignal) {
      await OneSignal.init({
        appId: "cac7726d-34a4-4be8-9f14-72eb52fa3b19",
        safari_web_id: "web.onesignal.auto.44737891-769a-4856-a052-0f3c94719003",
        notifyButton: { enable: false },
        promptOptions: {
          slidedown: { prompts: [{ type: "push", autoPrompt: false }] },
        },
      });

      // Sirf Chrome ka native popup, 15 second baad
      if (!OneSignal.Notifications.permission) {
        setTimeout(function () {
          OneSignal.Notifications.requestPermission();
        }, 100);
      }
    });
  `}
        </Script>

    
          
          {children}
       
      </body>
    </html>
  );
}