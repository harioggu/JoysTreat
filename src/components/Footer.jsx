import { Instagram, MessageCircle, Mail, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-terracotta-dark mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-golden mb-4 font-dancing">
              Joys Treat
            </h3>
            <p className="text-white text-sm opacity-90">
              Fresh, healthy food options for busy university students.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-golden mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="/"
                  className="text-white hover:text-golden transition-colors text-sm opacity-90"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/plans"
                  className="text-white hover:text-golden transition-colors text-sm opacity-90"
                >
                  Plans
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-white hover:text-golden transition-colors text-sm opacity-90"
                >
                  About Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-golden mb-4">
              Contact Us
            </h4>
            <div className="flex space-x-4">
              <a
                href="https://wa.me/9704053533"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white hover:bg-green-600 transition-all hover:scale-110"
              >
                <MessageCircle size={20} />
              </a>
              <a
                href="https://www.instagram.com/joys_treat_fruitbox"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center text-white hover:bg-pink-600 transition-all hover:scale-110"
              >
                <Instagram size={20} />
              </a>
              <a
                href="mailto:joystreatinfo@gmail.com"
                className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white hover:bg-orange-600 transition-all hover:scale-110"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-6 text-center">
          <p className="text-white text-sm flex items-center justify-center opacity-90">
            Made with{" "}
            <Heart size={16} className="mx-1 text-red-500 fill-red-500" /> by
            Joys Treat
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
