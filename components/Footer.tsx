import Link from "next/link";
import Image from "next/image";
import { Github, Twitter, Linkedin, MessageSquare } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get started for free</h2>
          <p className="text-xl text-gray-400 mb-8">
            Create a Dragonfly Cloud account and receive $100 in credit to try it out.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white bg-gradient-to-r from-red-600 to-orange-500 rounded-lg hover:shadow-xl transition-all"
            >
              Sign up for Free
            </Link>
            <Link
              href="/request-demo"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white bg-gray-800 border border-gray-700 rounded-lg hover:bg-gray-700 transition-colors"
            >
              Request Demo
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Image 
                  src="/dragonflydb.png" 
                  alt="Dragonfly DB Logo" 
                  width={32} 
                  height={32}
                  className="object-contain"
                />
                <h3 className="text-lg font-bold">DRAGONFLY DB</h3>
              </div>
              <ul className="space-y-2">
                <li>
                  <Link href="/cloud" className="text-gray-400 hover:text-white transition-colors">
                    Dragonfly Cloud
                  </Link>
                </li>
                <li>
                  <Link href="/self-hosted" className="text-gray-400 hover:text-white transition-colors">
                    Self-Hosted
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="text-gray-400 hover:text-white transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/benchmarks" className="text-gray-400 hover:text-white transition-colors">
                    Benchmarks
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Developers</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/docs" className="text-gray-400 hover:text-white transition-colors">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="/guides" className="text-gray-400 hover:text-white transition-colors">
                    Guides
                  </Link>
                </li>
                <li>
                  <Link href="https://github.com/dragonflydb/dragonfly" target="_blank" className="text-gray-400 hover:text-white transition-colors">
                    GitHub
                  </Link>
                </li>
                <li>
                  <Link href="/api-reference" className="text-gray-400 hover:text-white transition-colors">
                    API Reference
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Company</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-gray-400 hover:text-white transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="text-gray-400 hover:text-white transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Compare</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/vs-redis" className="text-gray-400 hover:text-white transition-colors">
                    vs Redis
                  </Link>
                </li>
                <li>
                  <Link href="/vs-memcached" className="text-gray-400 hover:text-white transition-colors">
                    vs Memcached
                  </Link>
                </li>
                <li>
                  <Link href="/vs-valkey" className="text-gray-400 hover:text-white transition-colors">
                    vs Valkey
                  </Link>
                </li>
                <li>
                  <Link href="/migration" className="text-gray-400 hover:text-white transition-colors">
                    Migration Guide
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-gray-400 text-sm mb-4 md:mb-0">
                © 2024 Dragonfly. All rights reserved. The world's fastest in-memory data store.
              </div>
              <div className="flex space-x-6">
                <Link href="https://twitter.com/dragonflydbio" target="_blank" className="text-gray-400 hover:text-white transition-colors">
                  <Twitter size={20} />
                </Link>
                <Link href="https://discord.gg/HsPjXGVH85" target="_blank" className="text-gray-400 hover:text-white transition-colors">
                  <MessageSquare size={20} />
                </Link>
                <Link href="https://github.com/dragonflydb/dragonfly" target="_blank" className="text-gray-400 hover:text-white transition-colors">
                  <Github size={20} />
                </Link>
                <Link href="https://www.linkedin.com/company/dragonflydb/" target="_blank" className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
