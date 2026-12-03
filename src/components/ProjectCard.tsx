"use client";

import { AvatarGroup, Button, Column, Flex, Heading, Icon, SmartLink, Text } from "@once-ui-system/core";
import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./ProjectCard.module.scss";

interface ProjectCardProps {
  href: string;
  priority?: boolean;
  images: string[];
  title: string;
  content: string;
  description: string;
  avatars: { src: string }[];
  link: string;
  compact?: boolean;
  showAllLink?: boolean;
}

interface ProjectImageCarouselProps {
  images: string[];
  title: string;
  priority: boolean;
}

function ProjectImageCarousel({ images, title, priority }: ProjectImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const pointerStartX = useRef<number | null>(null);
  const activeImage = images[activeIndex];

  if (!activeImage) {
    return null;
  }

  const showPrevious = () => {
    setActiveIndex((index) => Math.max(index - 1, 0));
  };
  const showNext = () => {
    setActiveIndex((index) => Math.min(index + 1, images.length - 1));
  };

  return (
    <>
      <div
        className={styles.carousel}
        onPointerDown={(event) => {
          if (
            (event.pointerType === "mouse" && event.button !== 0) ||
            (event.target as HTMLElement).closest("button")
          ) {
            return;
          }
          pointerStartX.current = event.clientX;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (pointerStartX.current !== null) {
            setDragOffset(event.clientX - pointerStartX.current);
          }
        }}
        onPointerUp={(event) => {
          if (pointerStartX.current === null) return;

          const distance = event.clientX - pointerStartX.current;
          const threshold = event.currentTarget.clientWidth * 0.2;
          if (Math.abs(distance) > threshold) {
            if (distance < 0) showNext();
            else showPrevious();
          }

          pointerStartX.current = null;
          setDragOffset(0);
          event.currentTarget.releasePointerCapture(event.pointerId);
        }}
        onPointerCancel={(event) => {
          pointerStartX.current = null;
          setDragOffset(0);
          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
          }
        }}
        onDragStart={(event) => event.preventDefault()}
      >
        {!loadedImages.has(activeImage) && failedImage !== activeImage && (
          <output className={styles.loading}>Loading</output>
        )}
        {failedImage === activeImage && (
          <output className={styles.loading}>Gambar gagal dimuat</output>
        )}
        <div
          className={`${styles.track} ${pointerStartX.current !== null ? styles.dragging : ""}`}
          style={{
            transform: `translateX(calc(-${activeIndex * 100}% + ${dragOffset}px))`,
          }}
        >
          {images.map((image, index) => (
            <div className={styles.slide} key={image}>
              <Image
                src={image}
                alt={`${title} — gambar ${index + 1}`}
                fill
                sizes="(max-width: 960px) 100vw, 960px"
                priority={priority && index === 0}
                className={styles.image}
                style={{ opacity: loadedImages.has(image) ? 1 : 0 }}
                onLoad={() =>
                  setLoadedImages((imagesLoaded) => new Set(imagesLoaded).add(image))
                }
                onError={() => setFailedImage(image)}
              />
            </div>
          ))}
        </div>
        {images.length > 1 && activeIndex > 0 && (
          <button
            type="button"
            className={`${styles.control} ${styles.previous}`}
            onClick={showPrevious}
            aria-label="Gambar sebelumnya"
          >
            <Icon name="chevronLeft" />
          </button>
        )}
        {images.length > 1 && activeIndex < images.length - 1 && (
          <button
            type="button"
            className={`${styles.control} ${styles.next}`}
            onClick={showNext}
            aria-label="Gambar berikutnya"
          >
            <Icon name="chevronRight" />
          </button>
        )}
      </div>
      {images.length > 1 && (
        <nav className={styles.indicators} aria-label="Pilih gambar proyek">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              className={`${styles.indicator} ${index === activeIndex ? styles.active : ""}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Tampilkan gambar ${index + 1}`}
              aria-current={index === activeIndex ? "true" : undefined}
            />
          ))}
        </nav>
      )}
    </>
  );
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  href,
  priority = false,
  images = [],
  title,
  content,
  description,
  avatars,
  link,
  compact = false,
  showAllLink = false,
}) => {
  return (
    <Column fillWidth gap="m" className={compact ? styles.compact : undefined}>
      {!compact && <ProjectImageCarousel images={images} title={title} priority={priority} />}
      <Flex
        s={{ direction: "column" }}
        fillWidth
        paddingX="s"
        paddingTop={compact ? "0" : "12"}
        paddingBottom={compact ? "0" : "24"}
        gap="l"
      >
        {title && (
          <Flex flex={5}>
            <Heading as="h2" wrap="balance" variant="heading-strong-xl">
              {title}
            </Heading>
          </Flex>
        )}
        {(avatars?.length > 0 || description?.trim() || content?.trim()) && (
          <Column flex={7} gap="16">
            {avatars?.length > 0 && <AvatarGroup avatars={avatars} size="m" reverse />}
            {description?.trim() && (
              <Text wrap="balance" variant="body-default-m" onBackground="neutral-medium">
                {description}
              </Text>
            )}
            <Flex gap="24" wrap>
              {content?.trim() && (
                <SmartLink
                  suffixIcon="arrowRight"
                  style={{ margin: "0", width: "fit-content" }}
                  href={href}
                >
                  <Text variant="body-default-s">Read case study</Text>
                </SmartLink>
              )}
              {link && (
                <SmartLink
                  suffixIcon="arrowUpRightFromSquare"
                  style={{ margin: "0", width: "fit-content" }}
                  href={link}
                >
                  <Text variant="body-default-s">View project</Text>
                </SmartLink>
              )}
            </Flex>
            {showAllLink && (
              <div className={styles.allProjectsAction}>
                <Button
                  href="/work"
                  variant="secondary"
                  size="s"
                  weight="default"
                  prefixIcon="grid"
                  className={styles.allProjectsButton}
                >
                  Lihat semua proyek
                </Button>
              </div>
            )}
          </Column>
        )}
      </Flex>
    </Column>
  );
};
