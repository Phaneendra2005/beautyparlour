import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  User,
} from 'lucide-react';
import { ALL_SERVICE_NAMES_BY_CATEGORY } from '../data/services';
import { BUSINESS, buildAppointmentWhatsAppUrl, buildGeneralEnquiryUrl } from '../data/business';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { StudioLocationMap } from './StudioLocationMap';

interface FormErrors {
  name?: string;
  phone?: string;
  category?: string;
  service?: string;
  date?: string;
  time?: string;
}

const CATEGORY_OPTIONS = Object.keys(ALL_SERVICE_NAMES_BY_CATEGORY);

function formatHumanDate(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (Number.isNaN(dateObj.getTime())) return isoDate;
  return dateObj.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function formatHumanTime(time24: string): string {
  if (!time24) return '';
  const [hStr, mStr] = time24.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return time24;
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${suffix}`;
}

export function AppointmentsVisitSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(0.1);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState<string>(CATEGORY_OPTIONS[0]);
  const [service, setService] = useState<string>(
    ALL_SERVICE_NAMES_BY_CATEGORY[CATEGORY_OPTIONS[0]][0]
  );
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const serviceOptions = ALL_SERVICE_NAMES_BY_CATEGORY[category] ?? [];

  const handleCategoryChange = (nextCategory: string) => {
    setCategory(nextCategory);
    const nextList = ALL_SERVICE_NAMES_BY_CATEGORY[nextCategory] ?? [];
    setService(nextList[0] ?? '');
    setErrors((prev) => ({ ...prev, category: undefined, service: undefined }));
  };

  const todayIso = new Date().toISOString().split('T')[0];

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      next.phone = 'Please enter a valid 10-digit WhatsApp or mobile number.';
    }
    if (!category) {
      next.category = 'Please choose a service category.';
    }
    if (!service) {
      next.service = 'Please select your desired service.';
    }
    if (!date) {
      next.date = 'Please select your preferred date.';
    }
    if (!time) {
      next.time = 'Please select your preferred time.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedUrl(null);
      return;
    }

    const whatsappUrl = buildAppointmentWhatsAppUrl({
      name,
      phone,
      category,
      service,
      date: formatHumanDate(date),
      time: formatHumanTime(time),
      message,
    });

    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="scroll-mt-16 bg-[#F9F2EE]/75 py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Part 1: Appointment Enquiry Form */}
        <div
          id="appointment"
          className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12"
        >
          <div className={`reveal-base lg:col-span-5 ${isVisible ? 'is-visible' : ''}`}>
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#8B6B47]">
              Appointments
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold leading-[1.12] text-[#493B3D] sm:text-4xl lg:text-5xl">
              Your Beauty Appointment Starts Here.
            </h2>
            <div className="mt-5 h-px w-16 bg-[#C6A16B]/60" aria-hidden="true" />
            <p className="mt-5 text-sm leading-relaxed text-[#493B3D]/80 sm:text-base">
              Select your preferred service, date, and time to open a prefilled WhatsApp message
              directly with Latha Beauty Makeover.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#493B3D]/70 sm:text-sm">
              Submitting sends an appointment enquiry and does not automatically confirm
              availability. Please wait for our reply on WhatsApp.
            </p>
          </div>

          <div
            className={`reveal-base lg:col-span-7 ${isVisible ? 'is-visible' : ''}`}
            style={{ transitionDelay: '80ms' }}
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[1.5rem] border border-[#D99AA5]/30 bg-white p-6 sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                {/* Customer Name */}
                <div>
                  <label
                    htmlFor="booking-name"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#493B3D]"
                  >
                    <User className="h-3.5 w-3.5 text-[#C6A16B]" aria-hidden="true" />
                    <span>Customer Name *</span>
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'booking-name-error' : undefined}
                    className={`mt-1.5 w-full rounded-xl border bg-[#FFF9F6]/65 px-3.5 py-2.5 text-sm text-[#493B3D] placeholder:text-[#493B3D]/45 focus:bg-white focus:outline-none ${
                      errors.name
                        ? 'border-[#A63A48] ring-1 ring-[#A63A48]/30'
                        : 'border-[#D99AA5]/50 focus:border-[#C6A16B]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="booking-name-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#A63A48]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#493B3D]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C6A16B]" aria-hidden="true" />
                    <span>WhatsApp / Contact Number *</span>
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    inputMode="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    placeholder="e.g. 98765 43210"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                    className={`mt-1.5 w-full rounded-xl border bg-[#FFF9F6]/65 px-3.5 py-2.5 text-sm text-[#493B3D] placeholder:text-[#493B3D]/45 focus:bg-white focus:outline-none ${
                      errors.phone
                        ? 'border-[#A63A48] ring-1 ring-[#A63A48]/30'
                        : 'border-[#D99AA5]/50 focus:border-[#C6A16B]'
                    }`}
                  />
                  {errors.phone && (
                    <p
                      id="booking-phone-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#A63A48]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                {/* Service Category */}
                <div>
                  <label
                    htmlFor="booking-category"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#493B3D]"
                  >
                    Select Service Category *
                  </label>
                  <select
                    id="booking-category"
                    value={category}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    aria-invalid={Boolean(errors.category)}
                    className="mt-1.5 w-full rounded-xl border border-[#D99AA5]/50 bg-[#FFF9F6]/65 px-3.5 py-2.5 text-sm text-[#493B3D] focus:border-[#C6A16B] focus:bg-white focus:outline-none"
                  >
                    {CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Desired Service */}
                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#493B3D]"
                  >
                    Select Desired Service *
                  </label>
                  <select
                    id="booking-service"
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      if (errors.service) setErrors((p) => ({ ...p, service: undefined }));
                    }}
                    aria-invalid={Boolean(errors.service)}
                    className="mt-1.5 w-full rounded-xl border border-[#D99AA5]/50 bg-[#FFF9F6]/65 px-3.5 py-2.5 text-sm text-[#493B3D] focus:border-[#C6A16B] focus:bg-white focus:outline-none"
                  >
                    {serviceOptions.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Date */}
                <div>
                  <label
                    htmlFor="booking-date"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#493B3D]"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#C6A16B]" aria-hidden="true" />
                    <span>Preferred Date *</span>
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    required
                    min={todayIso}
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      if (errors.date) setErrors((p) => ({ ...p, date: undefined }));
                    }}
                    aria-invalid={Boolean(errors.date)}
                    aria-describedby={errors.date ? 'booking-date-error' : undefined}
                    className={`mt-1.5 w-full rounded-xl border bg-[#FFF9F6]/65 px-3.5 py-2.5 text-sm text-[#493B3D] focus:bg-white focus:outline-none ${
                      errors.date
                        ? 'border-[#A63A48] ring-1 ring-[#A63A48]/30'
                        : 'border-[#D99AA5]/50 focus:border-[#C6A16B]'
                    }`}
                  />
                  {errors.date && (
                    <p
                      id="booking-date-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#A63A48]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.date}</span>
                    </p>
                  )}
                </div>

                {/* Preferred Time */}
                <div>
                  <label
                    htmlFor="booking-time"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#493B3D]"
                  >
                    <Clock className="h-3.5 w-3.5 text-[#C6A16B]" aria-hidden="true" />
                    <span>Preferred Time *</span>
                  </label>
                  <input
                    id="booking-time"
                    type="time"
                    required
                    value={time}
                    onChange={(e) => {
                      setTime(e.target.value);
                      if (errors.time) setErrors((p) => ({ ...p, time: undefined }));
                    }}
                    aria-invalid={Boolean(errors.time)}
                    aria-describedby={errors.time ? 'booking-time-error' : undefined}
                    className={`mt-1.5 w-full rounded-xl border bg-[#FFF9F6]/65 px-3.5 py-2.5 text-sm text-[#493B3D] focus:bg-white focus:outline-none ${
                      errors.time
                        ? 'border-[#A63A48] ring-1 ring-[#A63A48]/30'
                        : 'border-[#D99AA5]/50 focus:border-[#C6A16B]'
                    }`}
                  />
                  {errors.time && (
                    <p
                      id="booking-time-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#A63A48]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.time}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Additional Message */}
              <div className="mt-4">
                <label
                  htmlFor="booking-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#493B3D]"
                >
                  Additional Message (Optional)
                </label>
                <textarea
                  id="booking-message"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share any questions or bridal event details..."
                  className="mt-1.5 w-full rounded-xl border border-[#D99AA5]/50 bg-[#FFF9F6]/65 px-3.5 py-2.5 text-sm text-[#493B3D] placeholder:text-[#493B3D]/45 focus:border-[#C6A16B] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#493B3D] px-6 py-3.5 text-sm font-medium tracking-wide text-[#FFF9F6] transition-colors hover:bg-[#372B2D]"
              >
                <MessageCircle className="h-4 w-4 text-[#EAD5B1]" aria-hidden="true" />
                <span>Send Enquiry on WhatsApp</span>
              </button>

              {submittedUrl && (
                <div
                  role="status"
                  className="mt-4 rounded-2xl border border-[#AAB7A0] bg-[#AAB7A0]/15 p-4 text-sm text-[#493B3D]"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#493B3D]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold">WhatsApp enquiry prepared for {service}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#493B3D]/80">
                        Please send the message in WhatsApp and wait for confirmation of
                        availability. If WhatsApp did not open automatically:
                      </p>
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#493B3D] px-4 py-2 text-xs font-medium text-[#FFF9F6] hover:bg-[#382C2E]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#D99AA5]" aria-hidden="true" />
                        <span>Open WhatsApp Chat</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Part 2: Visit Our Studio — Editorial Location Illustration & Contact Details */}
        <div
          id="visit-studio"
          className={`reveal-base mt-16 scroll-mt-20 border-t border-[#D99AA5]/30 pt-14 ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {/* Centered Section Header matching visual reference */}
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.26em] text-[#8B6B47]">
              <span className="h-px w-8 bg-[#C6A16B]/60" aria-hidden="true" />
              <span>Visit Us</span>
              <span className="h-px w-8 bg-[#C6A16B]/60" aria-hidden="true" />
            </div>
            <h3 className="font-editorial mt-3 text-4xl font-semibold text-[#493B3D] sm:text-5xl">
              Visit Our Studio
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#493B3D]/75 sm:text-base">
              Find us in Nandyala. We&apos;d love to welcome you to Latha Beauty Makeover.
            </p>
          </div>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Large Visual Architectural Location Illustration */}
            <div className="lg:col-span-7">
              <StudioLocationMap />
            </div>

            {/* Right Column: Clean Editorial Address, Contact & Two Clear Actions */}
            <div className="lg:col-span-5">
              <div className="space-y-6">
                <div>
                  <h4 className="font-editorial text-2xl font-semibold text-[#493B3D]">
                    Studio Address
                  </h4>
                  <address className="mt-2 flex items-start gap-2.5 text-sm leading-relaxed text-[#493B3D]/85 not-italic sm:text-base">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C6A16B]" aria-hidden="true" />
                    <span>{BUSINESS.address}</span>
                  </address>
                </div>

                <div className="border-t border-[#D99AA5]/25 pt-5">
                  <h4 className="font-editorial text-2xl font-semibold text-[#493B3D]">
                    Get in Touch
                  </h4>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#493B3D]">
                    <a
                      href={BUSINESS.phoneHref}
                      className="inline-flex items-center gap-2 font-medium hover:text-[#8B6B47]"
                    >
                      <Phone className="h-4 w-4 text-[#C6A16B]" aria-hidden="true" />
                      <span>{BUSINESS.phoneDisplay}</span>
                    </a>
                    <a
                      href={BUSINESS.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium underline decoration-[#C6A16B]/55 underline-offset-4 hover:text-[#8B6B47]"
                    >
                      <Instagram className="h-4 w-4 text-[#C6A16B]" aria-hidden="true" />
                      <span>{BUSINESS.instagramHandle}</span>
                    </a>
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:max-w-xs">
                  <a
                    href={BUSINESS.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#493B3D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFF9F6] transition-colors hover:bg-[#372B2D]"
                  >
                    <Navigation className="h-3.5 w-3.5 text-[#EAD5B1]" aria-hidden="true" />
                    <span>Get Directions</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                  </a>

                  <a
                    href={buildGeneralEnquiryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#C6A16B]/60 bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#493B3D] transition-colors hover:bg-[#F5E1E4]/50"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#C6A16B]" aria-hidden="true" />
                    <span>WhatsApp Us</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
