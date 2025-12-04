import Link from "next/link";
import { BookOpen, FileText, Video } from "lucide-react";

const resources = [
  {
    icon: BookOpen,
    title: "System Design on AWS",
    description: "Discover how to conquer complex cloud challenges and build resilient, large-scale systems on AWS with real-world insights and best practices from experts Jayanth Kumar and Mandeep Singh.",
    label: "Free Digital Download",
    link: "/signup",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop",
  },
  {
    icon: FileText,
    title: "Patterns for a High-Performance Data Architecture",
    description: "Learn architectural patterns and best practices for building high-performance data systems that scale.",
    label: "White Paper",
    link: "/signup",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
  },
  {
    icon: Video,
    title: "An Introduction to Dragonfly Cloud",
    description: "Watch our comprehensive introduction to Dragonfly Cloud and see how it can transform your data infrastructure.",
    label: "Video Tutorial",
    link: "/signup",
    image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&h=300&fit=crop",
  },
];

export default function Resources() {
  return (
    <section id="resources" className="py-20 bg-gradient-to-br from-gray-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Free In-Memory Data Resources
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expand your knowledge with our curated collection of guides, papers, and tutorials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {resources.map((resource, index) => (
            <Link
              key={index}
              href={resource.link}
              className="bg-white rounded-xl overflow-hidden hover:shadow-2xl transition-all border border-gray-200 hover:border-red-300 group transform hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={resource.image}
                  alt={resource.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <span className="text-xs font-semibold text-white bg-red-600 px-3 py-2 rounded-full shadow-lg">
                    {resource.label}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 bg-white rounded-lg p-2 shadow-lg">
                  <resource.icon className="text-red-600" size={24} />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-red-600 transition-colors">
                  {resource.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {resource.description}
                </p>
                <span className="inline-flex items-center text-red-600 group-hover:text-red-700 font-medium">
                  Download Guide 
                  <span className="ml-1 transform group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
