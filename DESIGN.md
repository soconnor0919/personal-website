---
name: Sean O’Connor
description: A personal homepage for work, writing, travel, and side projects.
colors:
  paper: "#faf9f5"
  ink: "#192e42"
  reading-muted: "#53606b"
  reading-rule: "#d5d5cb"
  accent: "#006d68"
  paper-dark: "#121e29"
  ink-dark: "#f6f2e7"
  reading-muted-dark: "#bbc6ce"
  reading-rule-dark: "#394854"
  accent-dark: "#67d5c4"
  print: "#fffefb"
  caption: "#243845"
  postmark: "#00655f"
  postmark-dark: "#159d90"
typography:
  display:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(4rem, 7vw, 6rem)"
    fontWeight: 470
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(2.65rem, 5.8vw, 4.85rem)"
    fontWeight: 490
    lineHeight: 1.07
    letterSpacing: "-0.032em"
  section:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(2.1rem, 3.3vw, 2.75rem)"
    fontWeight: 490
    lineHeight: 1.07
    letterSpacing: "-0.032em"
  lead:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.48vw, 1.24rem)"
    fontWeight: 400
    lineHeight: 1.56
  body:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 400
    lineHeight: 1.65
  title:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "1.13rem"
    fontWeight: 610
    lineHeight: 1.38
    letterSpacing: "-0.015em"
  navigation:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "0.97rem"
    fontWeight: 520
    lineHeight: 1.65
  label:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 600
    lineHeight: 1.4
  location:
    fontFamily: "Caveat, cursive"
    fontSize: "clamp(1.4rem, 2.15vw, 1.9rem)"
    fontWeight: 500
    lineHeight: 1
rounded:
  portrait: "50%"
  project-mark: "0.7rem"
  project-preview: "3px"
spacing:
  icon: "0.5rem"
  row: "1rem"
  contact: "1.5rem"
  section: "3.2rem"
components:
  navigation:
    typography: "{typography.navigation}"
    textColor: "{colors.ink}"
  navigation-current:
    textColor: "{colors.accent}"
  menu:
    textColor: "{colors.ink}"
  index-link:
    typography: "{typography.label}"
    textColor: "{colors.accent}"
  index-row:
    textColor: "{colors.ink}"
    padding: "0.9rem 0"
  project-mark:
    size: "2.75rem"
    rounded: "{rounded.project-mark}"
  print-caption:
    backgroundColor: "{colors.print}"
    textColor: "{colors.caption}"
    typography: "{typography.location}"
  postcard-button:
    textColor: "{colors.caption}"
    width: "2.55rem"
    height: "2.65rem"
---

# Design System: Sean O’Connor

## Overview

**Creative North Star: "Postcards home"**

Sean’s photographs sit on ivory paper beside a personal introduction. A handwritten place name and a teal postmark connect each picture to a trip.

The main site carries the same ink, paper and book typography into its directories and essays. Fine rules separate entries so a reader can scan dates and titles together. Standalone experiments and earlier layout studies keep their own styles.

**Key Characteristics:**

- Original photographs with handwritten locations
- Deep blue type and small teal accents
- Open columns and thin horizontal rules

## Colors

**Primary.** Deep teal marks the current navigation link, index links, hover states and the stroke beneath Sean’s name. Dark mode uses light teal for those accents. The stamp has its own teal in each theme.

**Neutral.** Navy ink sits on ivory, with slate for dates and supporting text. Dark mode pairs warm white text with a deep blue background. In both themes, a subtle rule separates rows.

**The Print Rule.** Keep the photo border and caption strip warm white with dark lettering in both themes.

## Typography

Newsreader sets the greeting, page titles and home section headings. The greeting uses a lighter italic for Sean’s name (450). DM Sans carries the introduction, entries, navigation and article text. Article subheadings stay in bold DM Sans (700).

**The Handwriting Rule.** Use Caveat for the place on a print. Set the counter and controls in DM Sans.

## Layout

Header, main content and footer share a centered width (68rem maximum). The introduction takes up to 43ch beside the prints. Article prose runs to 68ch. The two indexes share row tracks above 800px so wrapped text keeps neighboring entries aligned.

- At 940px and below, side margins are 2rem and the gap between indexes narrows to 5%.
- At 800px and below, the prints follow the introduction, the indexes stack and trip galleries drop from three columns to two. The greeting scales with the viewport (3.4rem to 5.3rem).
- At 580px and below, side margins shrink to 1.375rem. Trip galleries and outside interests use one column.
- At 375px and below, the monogram, name and arrow buttons take less space.

## Elevation & Depth

The page lies flat. Overlapping prints cast soft, warm shadows. The front print tilts clockwise (3°), with two prints fanned behind it. Small project marks carry a lighter shadow.

## Shapes

Photo prints and gallery crops have square corners. The Interlock monogram beside Sean’s name follows the text color. The portrait on Experience is circular. Project marks have rounded corners, while project previews have a slight rounding.

## Components

**Navigation.** The active section has a teal underline. At 800px and below, Menu opens two columns of links. Escape closes the menu and returns focus to its button. Without scripting, the links stay visible.

**Links and indexes.** Underline links in prose. Make the whole index row a link, with a muted arrow at the far edge. Pair work titles with a project mark and description, and writing titles with a date. Keyboard focus uses a solid outline (2px with 4px offset).

**Postcards.** A landscape crop (1.43:1) sits inside a narrow mat (3.1%) with a deeper caption strip. The photo opens its trip. Buttons, arrow keys and swipes turn the prints. Announce the location and position together. Reduced motion removes the reveal and hover movement. Printing keeps the front photo straight and hides the controls, stamp and back prints.

## Do's and Don'ts

- **Do** keep the location and controls legible against the print in dark mode.
- **Do** preserve the original image proportions in the body of an article.
- **Don't** put separate shadows or backgrounds behind index rows.
- **Don't** rely on swiping as the only way to change a photograph.
