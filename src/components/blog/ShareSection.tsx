"use client";

import { Row, Text, Button, useToast } from "@once-ui-system/core";
import { socialSharing } from "@/resources";

interface ShareSectionProps {
  title: string;
  url: string;
}

interface SocialPlatform {
  name: string;
  icon: string;
  label: string;
  generateUrl: (title: string, url: string) => string;
}

const socialPlatforms: Record<string, SocialPlatform> = {
  x: {
    name: "x",
    icon: "twitter",
    label: "X",
    generateUrl: (title, url) => 
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
  },
  linkedin: {
    name: "linkedin",
    icon: "linkedin",
    label: "LinkedIn",
    generateUrl: (title, url) => 
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
  },
  facebook: {
    name: "facebook",
    icon: "facebook",
    label: "Facebook",
    generateUrl: (title, url) => 
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  pinterest: {
    name: "pinterest",
    icon: "pinterest",
    label: "Pinterest",
    generateUrl: (title, url) => 
      `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&description=${encodeURIComponent(title)}`,
  },
  whatsapp: {
    name: "whatsapp",
    icon: "whatsapp",
    label: "WhatsApp",
    generateUrl: (title, url) =>
      `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
  },
  instagram: {
    name: "instagram",
    icon: "instagram",
    label: "Instagram",
    generateUrl: (_title, url) => `https://www.instagram.com/direct/new/?text=${encodeURIComponent(url)}`,
  },
  reddit: {
    name: "reddit",
    icon: "reddit",
    label: "Reddit",
    generateUrl: (title, url) => 
      `https://reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`,
  },
  telegram: {
    name: "telegram",
    icon: "telegram",
    label: "Telegram",
    generateUrl: (title, url) => 
      `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  },
  email: {
    name: "email",
    icon: "email",
    label: "Gmail",
    generateUrl: (title, url) =>
      `https://mail.google.com/mail/?view=cm&fs=1&su=${encodeURIComponent(title)}&body=${encodeURIComponent(`Check out this post: ${url}`)}`,
  },
};

export function ShareSection({ title, url }: ShareSectionProps) {
  const { addToast } = useToast();

  if (!socialSharing.display) {
    return null;
  }

  const enabledPlatforms = Object.entries(socialSharing.platforms)
    .filter(([platformKey, enabled]) => enabled && platformKey !== "copyLink")
    .map(([platformKey]) => ({ key: platformKey, ...socialPlatforms[platformKey] }))
    .filter((platform) => platform.name);

  return (
    <Row fillWidth center gap="16" marginTop="32" marginBottom="16">
      <Text variant="label-default-m" onBackground="neutral-weak">
        Share this post:
      </Text>
      <Row data-border="rounded" gap="16" horizontal="center" wrap>
        {enabledPlatforms.map((platform) => (
          <Button
            key={platform.key}
            variant="secondary"
            size="s"
            href={platform.key === "instagram" ? undefined : platform.generateUrl(title, url)}
            onClick={
              platform.key === "instagram"
                ? async () => {
                    await navigator.clipboard.writeText(`${title}\n${url}`);
                    window.open("https://www.instagram.com/", "_blank", "noopener,noreferrer");
                    addToast({ variant: "success", message: "Pesan disalin. Tempel ke Instagram Story atau pesan." });
                  }
                : undefined
            }
            prefixIcon={platform.icon}
            aria-label={`Share on ${platform.label}`}
          />
        ))}
        {socialSharing.platforms.copyLink && (
          <Button
            variant="secondary"
            size="s"
            prefixIcon="link"
            aria-label="Copy post link"
            onClick={async () => {
              await navigator.clipboard.writeText(url);
              addToast({ variant: "success", message: "Link copied to clipboard" });
            }}
          />
        )}
      </Row>
    </Row>
  );
}
