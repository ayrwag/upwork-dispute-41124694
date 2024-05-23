"use client";

import { Container, Flex, IconButton, Link } from "@radix-ui/themes";
import { useTheme } from "next-themes";
import { SunIcon, MoonIcon } from "@radix-ui/react-icons";

export function Header() {
  const { theme, setTheme } = useTheme();

  return (
    <>
      <Container py={"5"} size="2">
        <Flex gap="5" align={"center"} justify={"center"} direction="row">
          {/* Link components from radix ui */}
          <Link href="/" weight="medium">Home</Link>
          <Link href="/getcoins" weight="medium">Get Coins</Link>
          <Link href="/reading" weight="medium">Reading History</Link>
          <Link href="/do/form" weight="medium">Daily Outlook</Link>

          {/* Theme toggle buttons */}
          <IconButton variant="outline" onClick={() => setTheme("light")}>
            <SunIcon />
          </IconButton>
          <IconButton variant="outline" onClick={() => setTheme("dark")}>
            <MoonIcon />
          </IconButton>
        </Flex>
      </Container>
    </>
  );
}
