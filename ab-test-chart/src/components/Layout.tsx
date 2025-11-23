import React from "react";
import type { PropsWithChildren } from "react";
import styles from "../styles/App.module.css";

export const Layout: React.FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <h1 className={styles.title}>A/B Test Conversion Rate</h1>
        <p className={styles.subtitle}>
          Interactive line chart of conversion rate (%) per variation.
        </p>
      </header>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        Built with React, TypeScript, Recharts.
      </footer>
    </div>
  );
};
