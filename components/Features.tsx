import { Zap, Shield, DollarSign, Code } from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Zap,
    title: "Performance At Scale",
    description: "2x Lower latency than Redis. Dragonfly Cloud delivers sub-millisecond latency at any scale, powering demanding workloads like ML feature stores and vector search.",
    link: "/signup",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
  },
  {
    icon: Shield,
    title: "Enterprise Grade",
    description: "Secure + 24x7 Support + Source Available. Built with enterprise security in mind with comprehensive monitoring and support.",
    link: "/signup",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=300&fit=crop",
  },
  {
    icon: DollarSign,
    title: "Get More For Less",
    description: "Up to 80% cost reduction compared to Redis. Achieve better performance while spending less on infrastructure.",
    link: "/signup",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=300&fit=crop",
  },
  {
    icon: Code,
    title: "Drop-In Replacement",
    description: "100% compatible with Redis, Valkey, and Memcached APIs. Migrate seamlessly without changing your application code.",
    link: "/signup",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=300&fit=crop",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Dragonfly?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Built from the ground up to handle modern cloud workloads with unmatched performance and efficiency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white rounded-lg p-2 shadow-lg">
                  <feature.icon className="text-red-600" size={24} />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {feature.description}
                </p>
                <Link
                  href={feature.link}
                  className="inline-flex items-center text-red-600 hover:text-red-700 font-medium group"
                >
                  Learn more 
                  <span className="ml-1 transform group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/signup"
            className="inline-flex items-center px-8 py-4 text-lg font-medium text-white bg-gradient-to-r from-red-600 to-orange-500 rounded-lg hover:shadow-xl transition-all"
          >
            Sign up for Free
          </Link>
          <Link
            href="https://github.com/dragonflydb/dragonfly"
            target="_blank"
            className="inline-flex items-center px-8 py-4 ml-4 text-lg font-medium text-red-600 bg-white border-2 border-red-600 rounded-lg hover:bg-red-50 transition-colors"
          >
            See Benchmarks
          </Link>
        </div>
      </div>
    </section>
  );
}
