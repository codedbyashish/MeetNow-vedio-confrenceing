import React from "react";
import { PricingTable } from "@clerk/clerk-react";

function Pricing() {
  return (
    <div className="min-h-screen bg-transparent px-4 pb-16 pt-28 font-sans text-slate-800 sm:px-8">
      {/* heading */}
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Upgrade Your Plan
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
          Choose the right plan for you and unlock the features of MeetNow.
        </p>
      </div>

      
      <div className="mx-auto w-full max-w-4xl">
        <PricingTable
          appearance={{
            variables: {
              colorPrimary: "#1e293b",
              borderRadius: "1rem",
            },
            elements: {
              pricingTableCard:
                "shadow-xl shadow-blue-900/10 ring-1 ring-white/60 backdrop-blur-md transition hover:-translate-y-1 hover:shadow-2xl",
            },
          }}
        />
      </div>
    </div>
  );
}

export default Pricing;