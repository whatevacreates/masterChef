

export default function WaveLine(props: React.SVGProps<SVGSVGElement>){

return (
<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 392 50"           
    width="220"
    height="50"
    fill="none"
    stroke="#5b9dc7"
    strokeWidth="10"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="block"
    preserveAspectRatio="xMidYMid meet"
    {...props}
  >
    <path
      d="
        M0 25
        c 28 -10 28 10 56 0
        c 28 -10 28 10 56 0
        c 28 -10 28 10 56 0
        c 28 -10 28 10 56 0
        c 28 -10 28 10 56 0
        c 28 -10 28 10 56 0
        c 28 -10 28 10 56 0
      "
    />
  </svg>
)
}