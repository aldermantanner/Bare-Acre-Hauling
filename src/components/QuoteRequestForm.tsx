import { useState, type FormEvent } from 'react';
import { PHONE_DISPLAY, PHONE_SMS_HREF } from '../lib/contact';

const SERVICES = ['Junk / yard debris', 'Demolition', 'Hot tub', 'Cleanout'] as const;
const PHOTO_FIELDS = ['photo', 'photo-2', 'photo-3'] as const;
const MAX_PHOTO_BYTES = 7 * 1024 * 1024;
const MAX_TOTAL_BYTES = 8 * 1024 * 1024;

type Status = 'idle' | 'sending' | 'sent' | 'error';

function selectedPhotos(form: HTMLFormElement): File[] {
  return PHOTO_FIELDS.flatMap((name) => {
    const value = new FormData(form).get(name);
    return value instanceof File && value.size > 0 ? [value] : [];
  });
}

export function QuoteRequestForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [photoCount, setPhotoCount] = useState(0);

  const refreshPhotoCount = (form: HTMLFormElement) => {
    setPhotoCount(selectedPhotos(form).length);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    const form = event.currentTarget;
    const data = new FormData(form);
    const photos = selectedPhotos(form);
    for (const name of PHOTO_FIELDS) {
      const photo = data.get(name);
      if (photo instanceof File && photo.size === 0) data.delete(name);
    }
    if (photos.some((photo) => photo.size > MAX_PHOTO_BYTES)) {
      setError(`One photo is over 7 MB. Remove it, or text the pictures to ${PHONE_DISPLAY}.`);
      return;
    }
    const total = photos.reduce((sum, photo) => sum + photo.size, 0);
    if (total > MAX_TOTAL_BYTES) {
      setError(`Those photos add up to more than 8 MB. Send fewer, or text them to ${PHONE_DISPLAY}.`);
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch('/', { method: 'POST', body: data });
      if (!response.ok) throw new Error(String(response.status));
      setStatus('sent');
      form.reset();
      setPhotoCount(0);
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="border border-forest/20 bg-cream px-5 py-8" role="status">
        <h3 className="font-display text-3xl uppercase text-forest">Request received</h3>
        <p className="mt-3 text-lg leading-relaxed text-[#3c3832]">
          Tanner will text you back with a price. You approve it before anything is loaded or torn down. This is not a set time.
        </p>
        <p className="mt-3 text-[#3c3832]">
          Need to add a photo?{' '}
          <a href={PHONE_SMS_HREF} className="font-semibold text-ember-deep underline underline-offset-2">
            Text it to {PHONE_DISPLAY}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      name="quote-request"
      method="POST"
      action="/quote-received.html"
      encType="multipart/form-data"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      onChange={(event) => refreshPhotoCount(event.currentTarget)}
      className="grid gap-4"
    >
      <input type="hidden" name="form-name" value="quote-request" />
      <input type="hidden" name="subject" value="New quote request from the Bare Acre Hauling site" />
      <p className="hidden" hidden>
        <label>
          Don’t fill this out if you’re human
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <label className="block text-sm font-bold text-ink" htmlFor="quote-name">
        Name
        <input
          id="quote-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className="mt-1 min-h-12 w-full border border-forest/30 bg-white px-3 text-base font-semibold text-ink"
        />
      </label>

      <label className="block text-sm font-bold text-ink" htmlFor="quote-phone">
        Phone
        <input
          id="quote-phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          className="mt-1 min-h-12 w-full border border-forest/30 bg-white px-3 text-base font-semibold text-ink"
        />
      </label>

      <label className="block text-sm font-bold text-ink" htmlFor="quote-location">
        Town or address
        <input
          id="quote-location"
          name="location"
          type="text"
          required
          autoComplete="street-address"
          className="mt-1 min-h-12 w-full border border-forest/30 bg-white px-3 text-base font-semibold text-ink"
        />
      </label>

      <label className="block text-sm font-bold text-ink" htmlFor="quote-service">
        Service
        <select
          id="quote-service"
          name="service"
          required
          defaultValue="Junk / yard debris"
          className="mt-1 min-h-12 w-full border border-forest/30 bg-white px-3 text-base font-semibold text-ink"
        >
          {SERVICES.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-sm font-bold text-ink" htmlFor="quote-description">
        What needs to go?
        <textarea
          id="quote-description"
          name="description"
          required
          rows={4}
          className="mt-1 w-full border border-forest/30 bg-white px-3 py-3 text-base font-semibold text-ink"
        />
      </label>

      <fieldset className="grid gap-3">
        <legend className="text-sm font-bold text-ink">Photos, optional</legend>
        {PHOTO_FIELDS.map((name, index) => (
          <label key={name} className="block text-sm font-bold text-ink" htmlFor={`quote-${name}`}>
            Photo {index + 1}
            <input
              id={`quote-${name}`}
              name={name}
              type="file"
              accept="image/*"
              className="mt-1 block w-full text-base text-ink file:mr-3 file:min-h-11 file:border-0 file:bg-forest file:px-3 file:font-bold file:text-cream"
            />
          </label>
        ))}
        <p className="text-sm font-normal text-[#5C564C]">
          {photoCount === 0
            ? 'No photos selected. You can attach up to 3 photos, 8 MB total. Text us if you have more.'
            : `${photoCount} photo${photoCount === 1 ? '' : 's'} selected. You can attach up to 3 photos, 8 MB total.`}
        </p>
      </fieldset>

      <label className="block text-sm font-bold text-ink" htmlFor="quote-day">
        Preferred day, optional
        <input
          id="quote-day"
          name="preferred-day"
          type="date"
          className="mt-1 min-h-12 w-full border border-forest/30 bg-white px-3 text-base font-semibold text-ink"
        />
        <span className="mt-1 block text-sm font-normal text-[#5C564C]">
          A preference only. It is not a set time. Tanner texts a price, and you approve it before any work starts.
        </span>
      </label>

      {error && (
        <p className="text-sm font-semibold text-ember-deep" role="alert">
          {error}
        </p>
      )}
      {status === 'error' && (
        <p className="text-sm font-semibold text-ember-deep" role="alert">
          That didn’t send. Text a photo to {PHONE_DISPLAY} and Tanner will price it.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex min-h-12 items-center justify-center bg-ember px-5 text-lg font-bold text-white hover:bg-ember-deep disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending…' : 'Send request'}
      </button>
    </form>
  );
}
