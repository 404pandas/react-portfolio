import { useEffect } from "react";
import PageContent from "../PageContent";

import { removeHyphensAndCapitalize } from "../../utils/helpers";

// Tab title + search-result description for each page. The home page keeps
// the title/description already written in index.html.
const SITE_NAME = "Mary Elenius";
const PAGE_META = {
  projects: {
    title: "Projects",
    description:
      "Web projects by Mary Elenius, from full-stack React apps to nonprofit sites, with walkthrough videos of each.",
  },
  technologies: {
    title: "Technologies",
    description:
      "The languages, front-end, back-end, and DevOps tools Mary Elenius works with, charted on a pirate compass.",
  },
  about: {
    title: "About",
    description:
      "The pirate log of Mary Elenius: a Sioux Falls developer, mother, and wildlife rescuer, and how she found her way into code.",
  },
  contact: {
    title: "Contact",
    description:
      "Send Mary Elenius a message about a project, a role, or just to say ahoy.",
  },
  phone: {
    title: "Mobile",
    description:
      "Mary Elenius builds mobile apps with React Native and Expo. Ring the bell if you need a hand on deck.",
  },
  whois: {
    title: "Who Is...?",
    description:
      "Who Is...? is a real-time \"who is more likely to\" personality game for couples, friends, and family, built with React Native.",
  },
  "privacy-policy": {
    title: "Privacy Policy",
    description:
      "Privacy policy for the Who Is...? app by Mary Elenius: what data is collected, how it is used, and your rights.",
  },
  "feed-sioux-falls": {
    title: "Feed Sioux Falls",
    description:
      "A web and mobile platform Mary Elenius built for Feed Sioux Falls, a nonprofit 24/7 community pantry and street outreach team.",
  },
};

// Captured once so returning to the home page restores the originals.
const DEFAULT_TITLE = document.title;
const descriptionTag = document.querySelector('meta[name="description"]');
const DEFAULT_DESCRIPTION = descriptionTag?.getAttribute("content") ?? "";
import Nav from "../../components/Nav";
import { Outlet } from "react-router-dom";

function Page({ currentPage }) {
  // Remove leading slash and check if it's empty for the root
  const isRootPage = currentPage === "/";
  const pageName = currentPage.substring(1);

  useEffect(() => {
    const meta = PAGE_META[pageName];
    if (!pageName) {
      document.title = DEFAULT_TITLE;
    } else {
      // Unlisted pages fall back to "privacy-policy" -> "Privacy Policy"
      const name = meta?.title || removeHyphensAndCapitalize(pageName);
      document.title = `${name} · ${SITE_NAME}`;
    }
    descriptionTag?.setAttribute(
      "content",
      meta?.description || DEFAULT_DESCRIPTION
    );
  }, [pageName]);

  return (
    <>
      {!isRootPage && <Nav />}
      <PageContent>
        <Outlet />
      </PageContent>
    </>
  );
}
export default Page;
