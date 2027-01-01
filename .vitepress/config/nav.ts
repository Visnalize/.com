import { DefaultTheme } from "vitepress";
import {
  AboutVisnalize,
  Blog,
  Metrics,
  Notes,
  Resources,
  Services,
  Testimonials,
} from "./sitelinks";

const navItems: DefaultTheme.Config["nav"] = [
  {
    text: "Apps",
    activeMatch: "^/(win7simu|brick1100|brickpals|aerohome)",
    items: [{ component: "NavApps" }],
  },
  {
    ...Blog,
    activeMatch: "^/blog",
  },
  {
    text: "Resources",
    activeMatch: "^/(resources|notes)",
    items: [
      Resources.Tools,
      Resources.WebDesktops,
      { ...Resources.Index, text: "All resources" },
      Notes,
    ],
  },
  {
    text: "About",
    activeMatch: "^/(about|services|metrics|testimonials)",
    items: [AboutVisnalize, Services, Metrics, Testimonials],
  },
];

export default navItems;
