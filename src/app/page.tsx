import {
  Heading,
  Text,
  Button,
  RevealFx,
  Column,
  Badge,
  Row,
  Tag,
  Schema,
  Meta,
  Line,
} from "@once-ui-system/core";
import { home, about, person, baseURL, routes } from "@/resources";
import { Projects } from "@/components/work/Projects";
import { Posts } from "@/components/blog/Posts";
import { HeroParticleImage } from "@/components";
import styles from "./page.module.scss";

export async function generateMetadata() {
  return Meta.generate({
    title: home.title,
    description: home.description,
    baseURL: baseURL,
    path: home.path,
    image: home.image,
  });
}

export default function Home() {
  return (
    <Column className={styles.homePage} maxWidth="m" gap="xl" paddingY="12" horizontal="center">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={home.path}
        title={home.title}
        description={home.description}
        image={`/api/og/generate?title=${encodeURIComponent(home.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Row
        fillWidth
        gap="24"
        vertical="center"
        className={styles.heroRow}
        style={{
          width: "100%",
          maxWidth: "1320px",
          margin: "0 auto",
          padding: "0 var(--home-content-gutter)",
          boxSizing: "border-box",
        }}
      >
        <Column flex={1} horizontal="center" align="center" className={styles.mobileHeroMedia}>
          {home.featured.display && (
            <RevealFx
              fillWidth
              horizontal="center"
              className={styles.mobileFeaturedBadge}
              style={{ order: 1 }}
            >
              <Badge
                className={styles.heroBadge}
                background="brand-alpha-weak"
                paddingX="16"
                paddingY="8"
                onBackground="neutral-strong"
                textVariant="label-default-m"
                arrow={false}
                href={home.featured.href}
              >
                <Row paddingY="2">{home.featured.title}</Row>
              </Badge>
            </RevealFx>
          )}

          <RevealFx translateY="12" delay={0.45} horizontal="start" style={{ order: 2 }}>
            <Column
              flex={1}
              horizontal="center"
              align="center"
              className={styles.heroPortraitWrap}
              style={{
                position: "relative",
                display: "flex",
                justifyContent: "center",
                width: "100%",
                maxWidth: "460px",
                justifySelf: "start",
                order: 2,
              }}
            >
              <div
                className={styles.heroPortrait}
                style={{
                  position: "relative",
                  width: "100%",
                  maxWidth: "460px",
                  height: "auto",
                  aspectRatio: "23 / 28",
                  overflow: "hidden",
                  borderRadius: "28px",
                  marginLeft: 0,
                  marginRight: "18px",
                }}
              >
                <HeroParticleImage
                  src="/images/home.png"
                  acSrc="/images/hero-ac.png"
                  alt={person.name}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: "30%",
                    pointerEvents: "none",
                  }}
                />
              </div>
            </Column>
          </RevealFx>
        </Column>
        <Column
          flex={1}
          horizontal="start"
          align="start"
          gap="m"
          className={styles.heroCopy}
          style={{
            minWidth: 0,
            width: "min(100%, 620px)",
            maxWidth: 620,
            flex: "0 1 620px",
          }}
        >
          {home.featured.display && (
            <RevealFx
              fillWidth
              horizontal="start"
              paddingTop="16"
              paddingBottom="32"
              className={styles.desktopFeaturedBadge}
            >
              <Badge
                className={styles.heroBadge}
                background="brand-alpha-weak"
                paddingX="16"
                paddingY="8"
                onBackground="neutral-strong"
                textVariant="label-default-m"
                arrow={false}
                href={home.featured.href}
              >
                <Row paddingY="2">{home.featured.title}</Row>
              </Badge>
            </RevealFx>
          )}
          <RevealFx translateY="4" fillWidth horizontal="start" paddingBottom="16">
            <Heading wrap="balance" variant="display-strong-l" className={styles.heroHeading}>
              {home.headline}
            </Heading>
          </RevealFx>
          <RevealFx translateY="8" delay={0.2} fillWidth horizontal="start" paddingBottom="32">
            <Text
              wrap="balance"
              onBackground="neutral-medium"
              variant="heading-default-xl"
              className={styles.heroText}
            >
              {home.subline}
            </Text>
          </RevealFx>
          <RevealFx
            paddingTop="12"
            delay={0.4}
            horizontal="start"
            className={styles.heroButtonWrap}
          >
            <Row gap="12" wrap>
              <Button
                id="about-dimas"
                data-border="rounded"
                href={about.path}
                variant="secondary"
                size="s"
                weight="default"
                prefixIcon="person"
                className={styles.heroCta}
              >
                About Dimas
              </Button>
              <Button
                id="download-cv"
                data-border="rounded"
                href="/cv/cv-dimas-achyar-t.pdf"
                download
                prefixIcon="download"
                variant="secondary"
                size="s"
                weight="default"
                className={styles.heroCta}
              >
                Download CV
              </Button>
            </Row>
          </RevealFx>
        </Column>
      </Row>
      <RevealFx fillWidth translateY="12" delay={0.55} horizontal="center">
        <Column fillWidth gap="12" paddingX="l" horizontal="center">
          <Heading as="h2" variant="heading-strong-s" align="center">
            Teknologi
          </Heading>
          <Row gap="8" wrap horizontal="center">
            {about.technical.skills.flatMap((skill) => skill.tags ?? []).map((tag) => (
              <Tag key={tag.name} size="l" prefixIcon={tag.icon}>
                {tag.name}
              </Tag>
            ))}
          </Row>
        </Column>
      </RevealFx>
      <RevealFx className={styles.projectSection} translateY="16" delay={0.6}>
        <Projects className={styles.homeProjects} range={[1, 3]} showAllLink />
      </RevealFx>
      {routes["/blog"] && (
        <Column className={styles.blogSection} fillWidth gap="24">
          <Row className={styles.blogDivider} fillWidth>
            <Line fillWidth />
          </Row>
          <Column
            className={styles.blogContent}
            fillWidth
            paddingX="l"
            gap="24"
          >
            <Row className={styles.blogTitle} fillWidth>
              <Heading as="h2" variant="display-strong-xs" wrap="balance">
                Latest from the blog
              </Heading>
            </Row>
            <Row className={styles.blogPosts} fillWidth>
              <Posts range={[1, 2]} columns="2" />
            </Row>
          </Column>
        </Column>
      )}
    </Column>
  );
}
