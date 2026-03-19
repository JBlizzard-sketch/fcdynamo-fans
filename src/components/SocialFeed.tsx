import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Facebook, Instagram, ExternalLink } from "lucide-react";

const SocialFeed = () => {
  const { t } = useTranslation();
  const fbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load Facebook SDK for embedded page plugin
    if (!(window as any).FB) {
      const script = document.createElement("script");
      script.src = "https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v18.0";
      script.async = true;
      script.defer = true;
      script.crossOrigin = "anonymous";
      document.body.appendChild(script);
    } else {
      (window as any).FB?.XFBML?.parse(fbRef.current);
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
          <Facebook className="w-5 h-5 text-primary" />
        </div>
        <h3 className="font-display text-2xl text-foreground">{t("home.socialFeed")}</h3>
      </div>

      <div className="premium-card-static overflow-hidden">
        {/* Facebook Page Plugin */}
        <div ref={fbRef} className="bg-card">
          <div
            className="fb-page"
            data-href="https://www.facebook.com/profile.php?id=100064738485023"
            data-tabs="timeline"
            data-width=""
            data-height="500"
            data-small-header="true"
            data-adapt-container-width="true"
            data-hide-cover="false"
            data-show-facepile="true"
          >
            <blockquote
              cite="https://www.facebook.com/profile.php?id=100064738485023"
              className="fb-xfbml-parse-ignore"
            >
              <a href="https://www.facebook.com/profile.php?id=100064738485023">FC Dynamo Kitui</a>
            </blockquote>
          </div>
        </div>

        {/* Social links */}
        <div className="p-4 border-t border-border flex items-center justify-center gap-4">
          <a
            href="https://www.facebook.com/profile.php?id=100064738485023"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-[hsl(221,44%,41%)] text-white rounded-lg text-xs font-display tracking-wide hover:opacity-90 transition-opacity"
          >
            <Facebook className="w-4 h-4" /> Facebook <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href="https://www.instagram.com/fc.dynamo.kitui"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[hsl(340,75%,55%)] to-[hsl(25,100%,55%)] text-white rounded-lg text-xs font-display tracking-wide hover:opacity-90 transition-opacity"
          >
            <Instagram className="w-4 h-4" /> Instagram <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default SocialFeed;
