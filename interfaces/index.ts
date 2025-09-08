export interface CardProps{
    title?: string;
    description?: string;
    image?:string;
    price?: number;
    rating?: number;
    location?: string;
    className?: string
}

export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export interface PropertyListing {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  images: string[];
  rating: number;
  amenities: string[];
  host: {
    name: string;
    avatar: string;
    verified: boolean;
  };
}