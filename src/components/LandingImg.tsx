import { useEffect, useState, type ImgHTMLAttributes } from "react";
import { supabase } from "@/integrations/supabase/client";
import { landingAssetPath } from "@/lib/landingAsset";

/** Image for landing pages: workspace members get a short-lived private link, visitors use the published-page link. */
export function LandingImg({ src, alt = "", ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const path = landingAssetPath(src);
  const [resolved, setResolved] = useState<string | undefined>(path ? undefined : src);
  useEffect(() => {
    if (!path) { setResolved(src); return; }
    let active = true;
    (async () => {
      let next = src;
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          const { data } = await supabase.storage.from("landing-assets").createSignedUrl(path, 3600);
          if (data?.signedUrl) next = data.signedUrl;
        }
      } catch { /* fall back to the published-page link */ }
      if (active) setResolved(next);
    })();
    return () => { active = false; };
  }, [src, path]);
  return <img src={resolved} alt={alt} {...props} />;
}
