export interface Testimonial {
  id: string;
  customer_name: string;
  rating: number;
  review_text: string;
  service_label: string;
}

/** No published review quotes. The site links out to Google instead. */
export const TESTIMONIALS: Testimonial[] = [];
