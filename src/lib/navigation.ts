import { getCollection } from "astro:content";

const profiles = await getCollection("profile");
const person = profiles[0]?.data;

export const links = [
  { label: "Home", href: import.meta.env.BASE_URL },
  { label: "Research", href: `${import.meta.env.BASE_URL}/researching` },
  { label: "Teaching", href: `${import.meta.env.BASE_URL}/teaching` },
  {
    label: "CV",
    href: `${import.meta.env.BASE_URL}${person.cv}`,
    external: true,
  },
];