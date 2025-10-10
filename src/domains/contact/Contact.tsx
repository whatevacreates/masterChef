import { Phone, Mail } from "lucide-react";
import { SiInstagram } from "react-icons/si";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-sand-400 text-sand-100 py-20 px-6 sm:px-10 lg:px-20"
    >
      <div className="max-w-4xl mx-auto text-center space-y-10">
        <div className="flex justify-center">
          {/* Shaka SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 50.45 27.72"
            className="w-20 h-auto stroke-sand-100"
            fill="#fcfbf9"
            stroke="#fcfbf9"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="6"
          >
            <line x1="3" y1="6.92" x2="9.65" y2="10.51" />
            <path d="M17.75,5.33c-.94,5.45-1.65,12.67-1.65,12.67" />
            <path d="M26.58,3c-1.15,3.43-1.84,7.16-2.44,10.36-.71,3.83-1.07,7.76-.83,11.35" />
            <path d="M32.67,8.75c-.94,3.83-1.52,8.13-1.15,13.2" />
            <path d="M38.91,15.9c3.18.43,6.98.31,8.55.31" />
          </svg>
        </div>

        <h2 className="text-4xl font-semibold tracking-tight">let's get in touch</h2>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-16">
          {/* Telefon */}
          <a
            href="tel:+41760000000"
            className="flex items-center gap-3 hover:text-sand-300 transition"
          >
            <Phone className="w-6 h-6" />
            <span className="text-lg">+41 76 000 00 00</span>
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/yourprofile"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 hover:text-sand-300 transition"
          >
            <SiInstagram className="w-6 h-6" />
            <span className="text-lg">@mateuszzielonka</span>
          </a>

          {/* Email */}
          <a
            href="mailto:hello@yourdomain.com"
            className="flex items-center gap-3 hover:text-sand-300 transition"
          >
            <Mail className="w-6 h-6" />
            <span className="text-lg">hello@yourdomain.com</span>
          </a>
        </div>
      </div>
    </section>
  );
}

