import {
  Body,
  Button,
  Container,
  Head,
  Html,
  Img,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import * as React from "react";

type ActionEmailProps = {
  /* The site's origin, for the logo. */
  siteUrl: string;
  /* The inbox preview line. */
  preview: string;
  /* The letter's heading. */
  heading: string;
  /* Paragraphs above the button. */
  paragraphs: string[];
  /* The button's label. */
  buttonLabel: string;
  /* Where the button goes. */
  url: string;
  /* A smaller line under the button, such as how long the link works. */
  note?: string;
};

/**
 * A short letter with one button: confirming an email, resetting a
 * password. Rendered to HTML on the server; inline styles only, since mail
 * clients ignore stylesheets.
 */
export function ActionEmail({
  siteUrl,
  preview,
  heading,
  paragraphs,
  buttonLabel,
  url,
  note,
}: ActionEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>{preview}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={{ textAlign: "center", marginBottom: "32px" }}>
            <Img
              src={`${siteUrl}/images/icons/logoBlue.png`}
              width="200"
              alt="Glimmer"
              style={{ display: "block", margin: "0 auto" }}
            />
          </Section>
          <Text style={h1}>{heading}</Text>
          {paragraphs.map((paragraph) => (
            <Text key={paragraph} style={text}>
              {paragraph}
            </Text>
          ))}
          <Section style={{ textAlign: "center", margin: "28px 0" }}>
            <Button href={url} style={button}>
              {buttonLabel}
            </Button>
          </Section>
          {!!note && <Text style={small}>{note}</Text>}
          <Text style={small}>
            Якщо кнопка не працює, скопіюйте це посилання в браузер:
            <br />
            {url}
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

const main = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    "'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "32px 24px",
  maxWidth: "560px",
  borderRadius: "12px",
};

const h1 = {
  fontSize: "20px",
  fontWeight: "bold",
  color: "#222",
  textAlign: "center" as const,
  margin: "0 0 16px 0",
};

const text = {
  fontSize: "14px",
  color: "#333",
  lineHeight: "1.5",
  textAlign: "center" as const,
  margin: "0 0 10px 0",
};

const button = {
  backgroundColor: "#94c5e8",
  color: "#000",
  fontSize: "14px",
  fontWeight: "bold",
  padding: "14px 28px",
  borderRadius: "999px",
  textDecoration: "none",
};

const small = {
  fontSize: "12px",
  color: "#777",
  lineHeight: "1.5",
  textAlign: "center" as const,
  margin: "0 0 10px 0",
  wordBreak: "break-all" as const,
};
