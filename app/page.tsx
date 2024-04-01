import React from 'react';
import Layout from './layout';
import AtmosphericArcanaNav from "./components/AtmosphericArcanaNav";

type PageProps = {
  children: React.ReactNode;
};

export default function Page({ children }: PageProps) {
  return (
    <Layout>
      {children}
        <AtmosphericArcanaNav />
    </Layout>
  );
}
