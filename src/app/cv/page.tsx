import React from "react";
import type { Metadata } from "next";
import styles from "./Cv.module.css";

export const metadata: Metadata = {
  title: "CV",
  description: "Full list of lighting and projection design credits.",
};

const COLUMNS = [
  "Production",
  "Company / Venue",
  "Position",
  "Lead Designer / Director",
];

/* Each row follows COLUMNS, plus a trailing year that is kept for ordering
   but not shown. Sections and rows render in the order written. */
const CV: { category: string; rows: string[][] }[] = [
  {
    category: "Projections / Video",
    rows: [
      ["Frozen", "White Plains Performing Arts Center", "Assoc. Designer", "Des: Kylee Loera / Dir: Frank Portanova", "2026"],
      ["Frozen", "Walnut Street Theatre", "Assoc. Designer", "Des: Kylee Loera / Dir: Glenn Casale", "2026"],
      ["The Laramie Project", "The Fieldston School", "Designer", "Dir: Clare Mottola", "2026"],
      ["Jim Henson’s Harmonious Hoopla", "Museum of the Moving Image", "Asst. Designer", "Des: Kylee Loera / Dir: John Tartaglia", "2026"],
      ["Come From Away", "Broadway Sacramento (Broadway at Music Circus)", "Assoc. Designer", "Des: Kylee Loera / Dir: Christopher D. Betts", "2026"],
      ["Aladdin and the Magic Carpet", "Midland Festival Ballet", "Video Programmer", "Des: Israel Rodriguez / Chor: Jill Eathorne Bahr", "2026"],
      ["Stardust: From Tin Pan Alley to Broadway", "92nd Street Y", "Designer", "Co-Des: Kylee Loera / Dir: Kathleen Marshall", "2026"],
      ["Susannah", "Opera Omaha / Orpheum", "Asst. Designer", "Des: Greg Emetaz / Dir: Patricia Racette", "2026"],
      ["Murder on the Orient Express", "Alabama Shakespeare Festival", "Asst. Designer", "Des: Kylee Loera / Dir: Quin Gresham", "2025"],
      ["The Curious Incident of the Dog in the Night-Time", "Chaminade College Preparatory School", "Designer", "Dir: Rob Grumich", "2025"],
      ["Hold On!", "The Black Rep", "Designer", "Dir: Ron Himes", "2024"],
    ],
  },
  {
    category: "Lighting",
    rows: [
      ["Lifetime Warranty", "Little Birdie Theatre Company / Mosesian Center for the Arts", "Designer", "Dir: Thomas Grant", "2026"],
      ["Shrek: The Musical", "Open Arts Alliance / Irvington Theater", "Designer", "Dir: Jennifer Dunn", "2026"],
      ["Land of Sweets", "The Stamford JCC", "Designer", "Dir: Jillian Hetherman", "2025"],
      ["Fixing Frankie", "Little Red Light Theatre / A.R.T. NYC", "Production Electrician", "Des: Aiden Bezark / Dir: Michael Blatt and Joe Langworth", "2025"],
      ["The Curious Incident of the Dog in the Night-Time", "Chaminade College Preparatory School", "Designer", "Dir: Rob Grumich", "2025"],
      ["Pazazz", "St. Louis Academy of Dance", "Designer", "", "2025"],
      ["A Christmas Carol", "Chaminade College Preparatory School", "Designer", "Dir: Susie Lawrence", "2024"],
      ["Pazazz", "St. Louis Academy of Dance", "Designer", "", "2024"],
    ],
  },
  {
    category: "Educational",
    rows: [
      ["The 25th Annual Putnam County Spelling Bee", "Washington University in St. Louis", "Lighting Designer", "Dir: Brenna Jones", "2025"],
      ["Urinetown", "Washington University in St. Louis", "Lighting Designer", "Dir: Zachary Berger", "2025"],
      ["2025 Dance Senior Capstone", "Washington University in St. Louis", "Lighting Designer", "Chor: Emma Katz", "2025"],
      ["2025 Dance Senior Capstone", "Washington University in St. Louis", "Projection Designer", "Chor: Emma Katz", "2025"],
      ["Escape", "Washington University in St. Louis", "Lighting Designer, Production Electrician", "Dir: Charlie Emanuel and Amelia Kaye", "2025"],
      ["The Rest Is Silence", "Washington University in St. Louis", "Lighting Designer", "Dir: Annie Powell", "2024"],
      ["Alice in Wonderland", "Washington University in St. Louis", "Projection Designer", "Dir: Leah Coleman", "2024"],
      ["God of Carnage", "Washington University in St. Louis", "Lighting Designer", "Dir: Sami Ginoplos", "2023"],
      ["Fucking A", "Washington University in St. Louis", "Lighting Designer", "Dir: Jacqueline Thompson", "2023"],
      ["Cabaret", "Washington University in St. Louis", "Projection Designer", "Dir: Jeffrey Matthews", "2023"],
      ["Let’s Eat", "Washington University in St. Louis", "Lighting Designer", "Dir: Shaun Rousso", "2022"],
      ["Retina Burn", "Washington University in St. Louis", "Lighting Designer", "", "2021"],
    ],
  },
];

export default function CvPage() {
  return (
    <div className={styles.container}>
      {/* The site nav already says whose page this is; paper has no nav. */}
      <h1 className="sr-only">CV</h1>
      <header className={styles.printOnly}>
        <h1>Zach Cohn</h1>
        <p className={styles.contact}>
          Lighting and projections designer · New York City
          <br />
          <a href="mailto:contact@zachwcohn.com">contact@zachwcohn.com</a>
          <span aria-hidden="true"> · </span>
          <a href="tel:+16464772420">(646)-477-2420</a>
          <span aria-hidden="true"> · </span>
          zachwcohn.com
        </p>
      </header>
      <div className={styles.scroll}>
        <table className={styles.table}>
          {CV.map(({ category, rows }) => (
            <tbody key={category}>
              <tr>
                <th
                  colSpan={COLUMNS.length}
                  scope="rowgroup"
                  className={styles.category}
                >
                  {category}
                </th>
              </tr>
              <tr className={styles.columns}>
                {COLUMNS.map((column) => (
                  <th key={column} scope="col">
                    {column}
                  </th>
                ))}
              </tr>
              {rows.map((row, index) => (
                <tr key={index}>
                  {row.slice(0, COLUMNS.length).map((cell, column) => (
                    <td key={column}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </div>
  );
}
