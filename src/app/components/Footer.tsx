'use client'

import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram } from 'react-icons/fa'
import { useSettings } from '../context/SettingsContext'

export default function Footer() {
  const { language, setLanguage, currency, setCurrency, t } = useSettings()

  return (
    <footer className="bg-[#0d0d0d] text-gray-300 mt-16 border-t border-gray-700 pt-10 relative z-30">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8 px-6">
        {/* ABOUT */}
        <div>
          <h3 className="text-white font-semibold mb-3">{t('ABOUT')}</h3>
          <ul className="space-y-2 text-sm">
            <li>Contact Us</li>
            <li>About Us</li>
            <li>Careers</li>
            <li>Cloak Stories</li>
            <li>Corporate Info</li>
          </ul>
  </div>

        {/* HELP */}
        <div>
          <h3 className="text-white font-semibold mb-3">{t('HELP')}</h3>
          <ul className="space-y-2 text-sm">
            <li>Payments</li>
            <li>Shipping</li>
            <li>Returns</li>
            <li>FAQ</li>
          </ul>
        </div>

        {/* POLICY */}
        <div>
          <h3 className="text-white font-semibold mb-3">{t('POLICY')}</h3>
          <ul className="space-y-2 text-sm">
            <li>Return Policy</li>
            <li>Terms of Use</li>
            <li>Security</li>
            <li>Privacy</li>
          </ul>
        </div>

        {/* SOCIAL */}
        <div>
          <h3 className="text-white font-semibold mb-3">{t('FOLLOW_US')}</h3>
          <div className="flex gap-3 mt-2">
            <a href="#" aria-label="Facebook" title="Facebook" className="hover:text-blue-400"><FaFacebookF /></a>
            <a href="#" aria-label="Twitter" title="Twitter" className="hover:text-sky-400"><FaTwitter /></a>
            <a href="#" aria-label="Instagram" title="Instagram" className="hover:text-pink-500"><FaInstagram /></a>
            <a href="#" aria-label="YouTube" title="YouTube" className="hover:text-red-500"><FaYoutube /></a>
          </div>
          <div className="mt-5 space-y-2 text-sm">
            <p>📍 Cloak Shop Pvt. Ltd.</p>
            <p>Pryagraj, Uttar Pradesh, India</p>
            <p>📞 +91 6391084852</p>
            <p>✉️ support@cloak.com</p>
          </div>
        </div>

        {/* SETTINGS */}
        <div>
          <h3 className="text-white font-semibold mb-3">{t('SETTINGS')}</h3>
          <div className="space-y-4 text-sm">
            <div className="flex flex-col gap-2">
              <label htmlFor="lang-select">🌐 {t('LANGUAGE')}</label>
              <select
                id="lang-select"
                aria-label="Language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-[#1a1a1a] text-gray-200 border border-gray-600 rounded-md px-3 py-2 w-full"
              >
                <option value="en">English</option>
                <option value="hi">Hindi</option>
                <option value="fr">French</option>
                <option value="de">German</option>
                <option value="es">Spanish</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="curr-select">💰 {t('CURRENCY')}</label>
              <select
                id="curr-select"
                aria-label="Currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="bg-[#1a1a1a] text-gray-200 border border-gray-600 rounded-md px-3 py-2 w-full"
              >
                <option value="INR">INR ₹</option>
                <option value="USD">USD $</option>
                <option value="EUR">EUR €</option>
                <option value="GBP">GBP £</option>
                <option value="JPY">JPY ¥</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-gray-700 mt-8 py-4 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} Cloak E-Commerce {t('COPYRIGHT')}
      </div>
    </footer>
  )
}
