export interface Testimonial {
  id: string;
  customer_name: string;
  rating: number;
  review_text: string;
  service_label: string;
}

/** Verbatim Google reviews. Family (Alderman) and trailer-rental reviews are excluded. */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "austin-c",
    customer_name: "Austin C.",
    rating: 5,
    review_text: "I hired Tanner and his crew at Bare Acre Hauling for pre-construction demolition and post-construction cleanup, and they did an excellent job! As a general contractor, I really appreciate working with people who are efficient, professional, and take pride in their work. Tanner and his guys were incredibly friendly, personable, and an absolute pleasure to work with. I’ll definitely be using them on my next project and would highly recommend them to anyone looking for quality work from a great group of guys!",
    service_label: "Google review",
  },
  {
    id: "vicki-m",
    customer_name: "Vicki M.",
    rating: 5,
    review_text: "Aces to work with. Arrived in time and quick removal. Will work with them again. Fair pricing based on market rates.",
    service_label: "Google review",
  },
  {
    id: "grace-r",
    customer_name: "Grace R.",
    rating: 5,
    review_text: "Tanner was so generous with his time and flexibility and made quick work of our yard cleanup! Appreciate you so much, clearing out all the dirt and rotted wood! Will hire again if needed!",
    service_label: "Google review",
  },
  {
    id: "lb-w",
    customer_name: "LB W.",
    rating: 5,
    review_text: "Tanner is absolutely amazing! Professional, polite, hard-working, diligent, listens to exactly what it is you need. Recommend 100%. It was a fairly large demolition of an old cattle barn inside heavy lumber, and cleaning and very impressed and grateful. Absolutely amazing A++++",
    service_label: "Google review",
  },
  {
    id: "suzanne-b",
    customer_name: "Suzanne B.",
    rating: 5,
    review_text: "Great service! They responded immediately and kept in touch. Picked everything up (plus some things we added) exactly when they said they would be here. I would recommend them 100%.",
    service_label: "Google review",
  },
  {
    id: "joy-f",
    customer_name: "Joy F.",
    rating: 5,
    review_text: "I highly recommend Bare Acre Hauling. I hired them to move my baby grand piano, it wasn't an easy job but Tanner and Tori were amazing. They showed up on time, took care not to make a mess and they worked their asses off. They got in and got the job done and put everything back in place when they were finished. I think the price was very fair and they earned every penny. After trying to schedule with several other companies that either didn't show up or tried to change things at the last minute, the whole process with Bare Acre went smoothly from start to finish and I couldn't be happier with them. Thank you Tanner and Tori!",
    service_label: "Google review",
  },
  {
    id: "amy-w",
    customer_name: "Amy W.",
    rating: 5,
    review_text: "Great service! Answered phone right away, gave me a quote a showed up the next day! Tanner was thorough in taking my info and completing the job with follow up. Would recommend to anyone.",
    service_label: "Google review",
  },
  {
    id: "marie-g",
    customer_name: "Marie G.",
    rating: 5,
    review_text: "Got an appointment right away, was on time. Very friendly, loaded my 2 items quickly and was gone. I would recommend this company to friends and family. And vet owned...",
    service_label: "Google review",
  },
  {
    id: "j-t",
    customer_name: "J T.",
    rating: 5,
    review_text: "Have used tanner 3 times now in the past month. Great communication, fair pricing, and responds quickly. Plan to continue using him as my main source for job site trash removal.",
    service_label: "Google review",
  },
  {
    id: "sally-b",
    customer_name: "Sally B.",
    rating: 5,
    review_text: "Tanner and his helper were better than awesome! Fast, efficient, tidy and came on a Sunday! His communication was WOW! 6 texts from booking until arrival and a nice thank you after. I only got 1 text from Costco when they came!! Bare Acre rocks!!!",
    service_label: "Google review",
  },
  {
    id: "madison-f",
    customer_name: "Madison F.",
    rating: 5,
    review_text: "My family needed help removing debris and junk in the backyard. After searching around I found Bare acre hauling. The service that Tanner provided was great, he was out here the next day. Very reasonable pricing and very nice. We will be using them again in the future.",
    service_label: "Google review",
  },
  {
    id: "brian-k",
    customer_name: "Brian K.",
    rating: 5,
    review_text: "I hired Bare Acre Hauling to clear out the storeroom at Big Burger Drive-In in Molalla, and they were excellent start to finish. They answered the phone when I called — rarer than it should be — and setting up the appointment was easy. I needed a specific day and time, and I needed them done and gone before we opened for the day. They showed up exactly when they said they would and were finished with time to spare. For a working restaurant, that matters more than almost anything else. They brought enough crew and enough equipment to knock out the whole job in one load. They took everything on my list, plus several extra items I hadn't planned on asking about. Then they swept up and cleaned the space before they left. I didn't ask them to do that, and it left the area ready to use again right away. If you're a business owner in the Molalla area sitting on a storeroom or back lot you've been avoiding, these are the guys to call. Prompt, straightforward, and they do more than the minimum.",
    service_label: "Google review",
  },
  {
    id: "toni-b",
    customer_name: "Toni B.",
    rating: 5,
    review_text: "Very professional, friendly, courteous and efficient with very fair pricing.",
    service_label: "Google review",
  },
];

export const HOME_REVIEW_IDS = ['brian-k', 'austin-c', 'sally-b', 'marie-g', 'suzanne-b'] as const;
export const AD_LANDING_REVIEW_IDS = ['brian-k', 'joy-f', 'austin-c'] as const;
export const CARPET_LANDING_REVIEW_IDS = ['brian-k', 'austin-c', 'joy-f'] as const;

/** Shortened only by cutting at a word boundary and adding an ellipsis. Wording is unchanged. */
export const REVIEW_EXCERPTS: Record<string, string> = {
  'brian-k':
    'I hired Bare Acre Hauling to clear out the storeroom at Big Burger Drive-In in Molalla, and they were excellent start to finish.',
  'joy-f':
    'I highly recommend Bare Acre Hauling. I hired them to move my baby grand piano, it wasn\'t an easy job but Tanner and Tori were amazing. They showed up on time, took care not to make a mess…',
  'austin-c':
    'I hired Tanner and his crew at Bare Acre Hauling for pre-construction demolition and post-construction cleanup, and they did an excellent job!',
};

export function reviewsByIds(ids: readonly string[]): Testimonial[] {
  return ids.map((id) => {
    const review = TESTIMONIALS.find((item) => item.id === id);
    if (!review) throw new Error(`Missing review: ${id}`);
    return review;
  });
}

