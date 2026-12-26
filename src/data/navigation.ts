export type NavSectionLayout = "vertical" | "horizontal" | "columns";

export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export interface NavSection {
  type: "section";
  id: string;
  label: string;
  layout: NavSectionLayout;
  items: NavLink[];
}

export interface NavDirectLink {
  type: "link";
  label: string;
  href: string;
}

export type NavItem = NavSection | NavDirectLink;

export const navItems: NavItem[] = [
  {
    type: "section",
    id: "nav-news-events",
    label: "News & Events",
    layout: "vertical",
    items: [
      { label: "Overview", href: "/news-events/" },
      { label: "News", href: "/news-events/news/" },
      { label: "Meetings", href: "/news-events/meetings/" },
      { label: "Walking Tours", href: "/news-events/walking-tours/" },
      { label: "Special Events", href: "/news-events/special-events/" },
      { label: "Exhibits/Resources", href: "/news-events/exhibits-resources/" },
      { label: "Awards", href: "/news-events/awards/" },
    ],
  },
  {
    type: "section",
    id: "nav-explore",
    label: "Explore",
    layout: "columns",
    items: [
      { label: "Overview", href: "/explore/" },
      {
        label: "Image Collections",
        href: "/explore/image-collections/",
        children: [
          {
            label: "Image database",
            href: "/explore/image-collections/image-database/",
          },
          {
            label: "Aerial photos",
            href: "/explore/image-collections/aerial-photos/",
          },
        ],
      },
      { label: "Video Presentations", href: "/explore/video-presentations/" },
      { label: "Then & Now", href: "/explore/then-and-now/" },
      {
        label: "Local History Collections",
        href: "/explore/local-history-collections/",
        children: [
          {
            label: "Tredyffrin History Digital Archives",
            href: "/explore/local-history-collections/tredyffrin-history-digital-archives/",
          },
          {
            label: "Charlestown History Digital Archives",
            href: "/explore/local-history-collections/charlestown-history-digital-archives/",
          },
          {
            label: "Easttown Deed History",
            href: "/explore/local-history-collections/easttown-deed-history/",
          },
        ],
      },
      { label: "People/Families", href: "/explore/people-families/" },
      {
        label: "Organizations/Businesses",
        href: "/explore/organizations-businesses/",
      },
    ],
  },
  {
    type: "section",
    id: "nav-research-archives",
    label: "Research Archives",
    layout: "vertical",
    items: [
      { label: "Overview", href: "/research-archives/" },
      {
        label: "Archive Search Hub",
        href: "/research-archives/archive-search-hub/",
      },
      {
        label: "Quarterly digital archive",
        href: "/research-archives/quarterly-digital-archive/",
      },
      {
        label: "Newspaper articles",
        href: "/research-archives/newspaper-articles/",
      },
      {
        label: "The Lincoln Institution",
        href: "/research-archives/lincoln-institution/",
      },
    ],
  },
  {
    type: "section",
    id: "nav-get-involved",
    label: "Get Involved",
    layout: "columns",
    items: [
      { label: "Overview", href: "/get-involved/" },
      { label: "Contact", href: "/get-involved/contact/" },
      { label: "About Us", href: "/get-involved/about-us/" },
      {
        label: "What we do and how you can get involved",
        href: "/get-involved/what-we-do/",
      },
      {
        label: "Archive Collecting Policy",
        href: "/get-involved/archive-collecting-policy/",
      },
      { label: "Donate", href: "/get-involved/donate/" },
      {
        label: "The Historical Society",
        href: "/get-involved/about-us/",
        children: [
          {
            label: "Overview, purpose, and 501(c)(3) nonprofit bylaws",
            href: "/get-involved/about-us/overview/",
          },
          {
            label: "Society History",
            href: "/get-involved/about-us/society-history/",
          },
          {
            label: "Officers and Board of Directors",
            href: "/get-involved/about-us/officers-and-board/",
          },
        ],
      },
      {
        label: "Documents / Forms",
        href: "/get-involved/documents-forms/",
        children: [
          {
            label: "Membership",
            href: "/get-involved/documents-forms/membership/",
          },
          {
            label: "Photo Release",
            href: "/get-involved/documents-forms/photo-release/",
          },
          {
            label: "Deed of Gift",
            href: "/get-involved/documents-forms/deed-of-gift/",
          },
        ],
      },
    ],
  },
  {
    type: "link",
    label: "Store",
    href: "/store/",
  },
];
