import { Link } from 'react-router-dom';
import { PawPrint, Mail, Phone, MapPin, Hammer } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-24 bg-gray-900 text-gray-300">
      <div className="container-pad py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="grid place-items-center w-9 h-9 rounded-xl bg-brand-500 text-white">
                <PawPrint className="w-5 h-5" />
              </span>
              <span className="text-xl font-display font-bold text-white">PetVerse</span>
            </div>
            <p className="text-sm leading-relaxed">
              One platform — every pet. Connected commerce, care and adoption for happy pets and
              happier humans.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/shop" className="hover:text-white">All Products</Link></li>
              <li><Link to="/pets" className="hover:text-white">Live Pets</Link></li>
              <li><Link to="/adoption" className="hover:text-white">Adoption</Link></li>
              <li><Link to="/grooming" className="hover:text-white">Grooming</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Care</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/vet" className="hover:text-white">Vet Appointments</Link></li>
              <li><Link to="/dashboard" className="hover:text-white">My Dashboard</Link></li>
              <li><Link to="/permissions" className="hover:text-white">Role Permissions</Link></li>
              <li><Link to="/journey" className="hover:text-white">Customer Journey</Link></li>
              <li><a href="#" className="hover:text-white">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>123 Pet Street, Bengaluru, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>hello@petverse.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
          <p>© {new Date().getFullYear()} PetVerse. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Cookies</a>
            <a
              href="#"
              className="group inline-flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-gradient-to-r from-amber-500/15 to-orange-500/15 ring-1 ring-amber-400/40 hover:from-amber-500/25 hover:to-orange-500/25 transition-colors"
              aria-label="Digital Hammer"
            >
              <span className="grid place-items-center w-6 h-6 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-sm">
                <Hammer className="w-3.5 h-3.5" />
              </span>
              <span className="text-[11px] uppercase tracking-[0.14em] font-bold text-white">
                Digital Hammer
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
