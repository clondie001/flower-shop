import { CheckCircle } from 'lucide-react';
import Image from 'next/image';

interface ServiceCardProps {
  service: {
    title: string;
    description: string;
    icon: React.ReactNode;
    features: string[];
    imageUrl?: string;
  };
}

const ServiceCard = ({ service }: ServiceCardProps) => {
  return (
    <div className="group bg-primary-light rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-border">
       {/* Image/Icon */}
      <div className="relative h-48 w-full overflow-hidden rounded-2xl mb-6 group-hover:scale-105 transition-transform duration-300">
        {service.imageUrl ? (
          <Image
            src={service.imageUrl}
            alt={service.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full bg-primary-light flex items-center justify-center">
            <div className="text-primary-dark text-4xl">
              {service.icon}
            </div>
          </div>
        )}
      </div>
      
      {/* Title & Description */}
      <h3 className="font-serif text-2xl font-semibold text-text-dark mb-3">
        {service.title}
      </h3>
      <p className="text-text-light mb-6">
        {service.description}
      </p>
      
      {/* Features */}
      <ul className="space-y-3">
        {service.features.map((feature, index) => (
          <li key={index} className="flex items-center">
            <CheckCircle className="w-5 h-5 text-primary-dark mr-3 flex-shrink-0" />
            <span className="text-text-dark">{feature}</span>
          </li>
        ))}
      </ul>
      
      {/* CTA */}
      <div className="mt-8 pt-6 border-t border-border">
        <button className="w-full bg-primary-light text-primary-dark py-3 rounded-full hover:bg-primary transition-colors font-medium group/button">
          <span className="group-hover/button:tracking-wider transition-all">了解更多</span>
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;