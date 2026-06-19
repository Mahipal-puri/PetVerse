export type UserRole =
  | 'super-admin'
  | 'store-manager'
  | 'employee'
  | 'veterinarian'
  | 'customer';

export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  joinedOn: string;
  lastSeen: string;
  active: boolean;
}

export type PetSpecies = 'Dog' | 'Cat' | 'Bird' | 'Fish' | 'Small Pet';

export interface Pet {
  id: string;
  name: string;
  species: PetSpecies;
  breed: string;
  age: string;
  price: number;
  image: string;
  description: string;
  vaccinated: boolean;
  available: boolean;
  forAdoption: boolean;
}

export type ProductCategory =
  | 'Food'
  | 'Toys'
  | 'Accessories'
  | 'Medicines'
  | 'Grooming';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  brand: string;
  price: number;
  image: string;
  description: string;
  stock: number;
  rating: number;
}

export interface GroomingService {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: number;
  icon: string;
}

export type WeekDay = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface Veterinarian {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  image: string;
  availableSlots: string[];
  // Extended profile data
  honorific?: string;          // Dr., Prof., etc.
  subtitle?: string;           // Short bio line — e.g. "Indian veterinarian and surgeon"
  bio: string[];               // Paragraphs of biography
  born?: { date: string; place: string };
  nationality?: string;
  education: Array<{ degree: string; institution: string; year: string }>;
  certifications: string[];
  awards: string[];
  languages: string[];
  specialties: string[];       // multiple
  license: string;             // e.g. KVC-2014-09823
  clinic: { name: string; address: string };
  consultationFee: number;     // in INR
  weeklySchedule: Record<WeekDay, string[]>;  // slots per day
  reviewsCount: number;
  patientsHelped: number;
  socials?: {
    website?: string;
    linkedin?: string;
    research?: string;
  };
}

export interface Category {
  id: string;
  name: string;
  species: PetSpecies;
  image: string;
  petCount: number;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  qty: number;
}

export interface Review {
  id: string;
  targetId: string; // pet or product id
  author: string;
  avatar?: string;
  rating: number; // 1-5
  title: string;
  body: string;
  date: string;
  verified: boolean;
  helpful: number;
}

export type NotificationType =
  | 'vaccination'
  | 'order'
  | 'appointment'
  | 'stock'
  | 'adoption'
  | 'system';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  time: string;
  read: boolean;
  href?: string;
}

export type OrderStatus =
  | 'Placed'
  | 'Confirmed'
  | 'Shipped'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export interface OrderLine {
  productId: string;
  name: string;
  image: string;
  price: number;
  qty: number;
}

export interface Order {
  id: string;
  date: string;
  status: OrderStatus;
  items: OrderLine[];
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod: 'razorpay' | 'stripe' | 'cod';
  address: {
    name: string;
    street: string;
    city: string;
    pin: string;
    phone: string;
  };
  trackingHistory: Array<{ status: OrderStatus; at: string; note?: string }>;
}

export interface Coupon {
  code: string;
  label: string;
  kind: 'percent' | 'flat';
  value: number; // % for percent, ₹ for flat
  minOrder?: number;
}

export interface AuditEntry {
  id: string;
  actor: string;
  role: UserRole;
  action: string;
  target?: string;
  at: string;
  severity: 'info' | 'warning' | 'critical';
}

export interface AdoptionRequest {
  id: string;
  petId: string;
  petName: string;
  petImage: string;
  applicant: string;
  city: string;
  submittedOn: string;
  status: 'Pending' | 'Under Review' | 'Approved' | 'Rejected';
  notes?: string;
}

export interface MedicalRecord {
  id: string;
  petName: string;
  ownerName: string;
  species: string;
  date: string;
  visitType: 'Checkup' | 'Vaccination' | 'Surgery' | 'Follow-up' | 'Emergency';
  diagnosis: string;
  treatment: string;
  prescription?: string[];
  nextVisit?: string;
}

export interface EmployeeMember {
  id: string;
  name: string;
  role: 'Store Manager' | 'Employee' | 'Groomer' | 'Veterinarian';
  email: string;
  avatar?: string;
  shift: string;
  active: boolean;
}

export type EmployeeTaskStatus = 'todo' | 'in-progress' | 'done';
export interface EmployeeTask {
  id: string;
  title: string;
  detail?: string;
  status: EmployeeTaskStatus;
  due: string;
  priority: 'low' | 'medium' | 'high';
  type: 'order' | 'stock' | 'customer' | 'pet';
}
