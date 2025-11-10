import React from "react";
import AbonnementCard from "./components/AbonnementCard/AbonnementCard";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center pt-10 gap-6">
      <h1 className="text-3xl font-bold mb-6">Nos abonnements</h1>

      <div className="flex flex-wrap gap-6 justify-center">
        {/* Carte noire */}
        <AbonnementCard
          title="Premium Pro"
          price="49,99€"
          credits="Accès complet"
          color="black"
          isBestSeller={true}
        />

        {/* Carte violette */}
        <AbonnementCard
          title="Starter Pack"
          price="19,99€"
          credits="Accès limité"
          color="violet"
          isPromo={true}
        />
      </div>
    </div>
  );
}
