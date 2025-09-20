import * as React from "react";



export default function Arrow(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 55 40" fill="none" className="w-16 h-6">
      <line x1="36.35" y1="13.46" x2="-30.5" y2="13.46"
            stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M24.36,1.5c0,6.6,5.35,11.94,11.94,11.94"
            stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M24.37,25.41c0-6.6,5.35-11.94,11.94-11.94"
            stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
