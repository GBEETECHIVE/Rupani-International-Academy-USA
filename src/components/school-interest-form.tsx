"use client";

import {
  useRef,
  useState,
  type ChangeEventHandler,
  type FormEvent,
} from "react";

const TO = "info@rupaniacademyusa.com";
const ENDPOINT = `https://formsubmit.co/ajax/${TO}`;

const referralOptions = [
  "Facebook",
  "Referral",
  "Flyer",
  "Office Visit",
  "Billboard ad",
  "Other",
];

const interestOptions = [
  "Admission",
  "Campus Tour",
  "Fee Details",
  "Scholarship Info",
];

const childAgeOptions = [
  { value: "under-1", label: "Under 1 year" },
  ...Array.from({ length: 18 }, (_, index) => {
    const age = index + 1;
    return {
      value: String(age),
      label: `${age} ${age === 1 ? "year" : "years"}`,
    };
  }),
];

const countryOptions = [
  {
    value: "United States",
    nationality: "American",
    cities: ["Houston", "Austin", "Dallas", "San Antonio", "New York", "Los Angeles", "Chicago"],
  },
  {
    value: "India",
    nationality: "Indian",
    cities: ["Mumbai", "Delhi", "Bengaluru", "Hyderabad", "Chennai", "Kolkata"],
  },
  {
    value: "Pakistan",
    nationality: "Pakistani",
    cities: ["Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad"],
  },
  {
    value: "Bangladesh",
    nationality: "Bangladeshi",
    cities: ["Dhaka", "Chattogram", "Khulna", "Rajshahi"],
  },
  {
    value: "Canada",
    nationality: "Canadian",
    cities: ["Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa"],
  },
  {
    value: "United Kingdom",
    nationality: "British",
    cities: ["London", "Birmingham", "Manchester", "Glasgow", "Edinburgh"],
  },
  {
    value: "United Arab Emirates",
    nationality: "Emirati",
    cities: ["Dubai", "Abu Dhabi", "Sharjah", "Ajman"],
  },
  {
    value: "Saudi Arabia",
    nationality: "Saudi",
    cities: ["Riyadh", "Jeddah", "Mecca", "Medina"],
  },
  {
    value: "Qatar",
    nationality: "Qatari",
    cities: ["Doha", "Al Rayyan", "Al Wakrah"],
  },
  {
    value: "Kuwait",
    nationality: "Kuwaiti",
    cities: ["Kuwait City", "Hawalli", "Salmiya"],
  },
  {
    value: "Nepal",
    nationality: "Nepali",
    cities: ["Kathmandu", "Pokhara", "Lalitpur", "Biratnagar"],
  },
  {
    value: "Sri Lanka",
    nationality: "Sri Lankan",
    cities: ["Colombo", "Kandy", "Galle", "Negombo"],
  },
  {
    value: "Australia",
    nationality: "Australian",
    cities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"],
  },
  {
    value: "New Zealand",
    nationality: "New Zealander",
    cities: ["Auckland", "Wellington", "Christchurch", "Hamilton"],
  },
  {
    value: "China",
    nationality: "Chinese",
    cities: ["Beijing", "Shanghai", "Guangzhou", "Shenzhen", "Chengdu"],
  },
  {
    value: "Japan",
    nationality: "Japanese",
    cities: ["Tokyo", "Osaka", "Kyoto", "Yokohama", "Nagoya"],
  },
  {
    value: "Germany",
    nationality: "German",
    cities: ["Berlin", "Hamburg", "Munich", "Frankfurt", "Cologne"],
  },
  {
    value: "France",
    nationality: "French",
    cities: ["Paris", "Marseille", "Lyon", "Toulouse", "Nice"],
  },
  {
    value: "Nigeria",
    nationality: "Nigerian",
    cities: ["Lagos", "Abuja", "Kano", "Ibadan"],
  },
  {
    value: "Kenya",
    nationality: "Kenyan",
    cities: ["Nairobi", "Mombasa", "Kisumu", "Nakuru"],
  },
  {
    value: "South Africa",
    nationality: "South African",
    cities: ["Johannesburg", "Cape Town", "Durban", "Pretoria"],
  },
  {
    value: "Mexico",
    nationality: "Mexican",
    cities: ["Mexico City", "Guadalajara", "Monterrey", "Puebla"],
  },
  {
    value: "Brazil",
    nationality: "Brazilian",
    cities: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador"],
  },
  {
    value: "Other",
    nationality: "Other",
    cities: [],
  },
] as const;

const namePattern = /^[\p{L} ]+$/u;
const emailPattern = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)*\.[^\s@.]{2,}$/u;
const phonePattern = /^\d+$/;
const filterLettersAndSpaces = (value: string) =>
  value.replace(/[^\p{L} ]/gu, "").replace(/ {2,}/g, " ");

const labelClassName = "block text-[13px] font-semibold leading-5 text-ink";

const inputBase =
  "mt-2 w-full rounded-lg border border-[#d4d8da] bg-white px-3 text-[13px] text-ink outline-none transition-colors placeholder:text-[#8a95a3] focus:border-gold focus:ring-2 focus:ring-gold/20";

function FormInput({
  id,
  label,
  placeholder,
  type = "text",
  required = true,
  value,
  onChange,
  inputMode,
}: {
  id: string;
  label: string;
  placeholder: string;
  type?: "text" | "email" | "tel";
  required?: boolean;
  value?: string;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  inputMode?: "numeric";
}) {
  return (
    <label htmlFor={id} className={labelClassName}>
      {label}
      {required && (
        <span aria-hidden="true" className="ml-1 text-red-600">
          *
        </span>
      )}
      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={onChange}
        inputMode={inputMode}
        className={`${inputBase} h-[41px] font-normal`}
      />
    </label>
  );
}

type Status = "idle" | "sending" | "success" | "fallback" | "error";

const formSteps = [
  "Parent /Guardian & Student Details",
  "Let's Stay in Touch",
  "Additional Information",
];

export default function InterestForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [childCount, setChildCount] = useState(1);
  const [activeStep, setActiveStep] = useState(1);
  const [error, setError] = useState("");
  const [gmailUrl, setGmailUrl] = useState("");
  const [guardianName, setGuardianName] = useState("");
  const [stateName, setStateName] = useState("");
  const [primaryPhone, setPrimaryPhone] = useState("");
  const [alternativePhone, setAlternativePhone] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("");
  const [otherCountry, setOtherCountry] = useState("");
  const [city, setCity] = useState("");
  const [otherCity, setOtherCity] = useState("");
  const selectedCountry = countryOptions.find(
    (option) => option.value === country
  );

  function navigateToStep(targetStep: number) {
    if (targetStep <= activeStep) {
      setActiveStep(targetStep);
      setError("");
      setStatus("idle");
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    if (targetStep !== activeStep + 1) return;

    const currentSection = formRef.current?.querySelector<HTMLElement>(
      `[data-step="${activeStep}"]`
    );
    if (activeStep === 1) {
      const nameInput =
        currentSection?.querySelector<HTMLInputElement>("#guardian-name");
      const value = nameInput?.value.trim() || "";
      nameInput?.setCustomValidity(
        namePattern.test(value)
          ? ""
          : "Enter a name using letters and spaces only."
      );
    }
    if (activeStep === 2) {
      const stateInput =
        currentSection?.querySelector<HTMLInputElement>("#state");
      const stateValue = stateInput?.value.trim() || "";
      stateInput?.setCustomValidity(
        namePattern.test(stateValue)
          ? ""
          : "Enter a state using letters and spaces only."
      );
      const emailInput =
        currentSection?.querySelector<HTMLInputElement>("#email");
      const value = emailInput?.value.trim() || "";
      emailInput?.setCustomValidity(
        emailPattern.test(value)
          ? ""
          : "Enter an email address with @ and a domain extension, such as .com or .org."
      );
      const postalCodeInput =
        currentSection?.querySelector<HTMLInputElement>("#postal-code");
      const postalCodeValue = postalCodeInput?.value.trim() || "";
      postalCodeInput?.setCustomValidity(
        !postalCodeValue || phonePattern.test(postalCodeValue)
          ? ""
          : "Postal code can contain digits only."
      );
    }
    const firstInvalidField = currentSection?.querySelector<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >("input:invalid, select:invalid, textarea:invalid");

    if (firstInvalidField) {
      firstInvalidField.reportValidity();
      return;
    }

    setActiveStep(targetStep);
    setError("");
    setStatus("idle");
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);

    // Honeypot: real visitors never fill this hidden field
    if (d.get("_honey")) return;

    const raw = (key: string) => String(d.get(key) || "").trim();
    const get = (key: string) => raw(key) || "-";
    const submittedName = raw("guardian-name");
    const submittedState = raw("state");
    const email = raw("email");
    const submittedPrimaryPhone = raw("primary-phone");
    const submittedAlternativePhone = raw("alternative-phone");
    const submittedPostalCode = raw("postal-code");

    if (!namePattern.test(submittedName)) {
      setError("Enter a name using letters and spaces only.");
      setStatus("error");
      setActiveStep(1);
      return;
    }

    if (!namePattern.test(submittedState)) {
      setError("Enter a state using letters and spaces only.");
      setStatus("error");
      setActiveStep(2);
      return;
    }

    if (!emailPattern.test(email)) {
      setError(
        "Enter an email address with @ and a domain extension, such as .com or .org."
      );
      setStatus("error");
      setActiveStep(2);
      return;
    }

    if (
      !phonePattern.test(submittedPrimaryPhone) ||
      (submittedAlternativePhone &&
        !phonePattern.test(submittedAlternativePhone))
    ) {
      setError("Phone numbers can contain digits only.");
      setStatus("error");
      setActiveStep(2);
      return;
    }

    if (!phonePattern.test(submittedPostalCode)) {
      setError("Postal code can contain digits only.");
      setStatus("error");
      setActiveStep(2);
      return;
    }

    const selectedInterests = d.getAll("interests").map(String);
    if (selectedInterests.length === 0) {
      setError("Please select at least one area of interest.");
      setStatus("error");
      form.querySelector<HTMLInputElement>('input[name="interests"]')?.focus();
      return;
    }

    setStatus("sending");
    setError("");

    const interests = selectedInterests.join(", ");
    const childDetails: Record<string, string> = {};
    const childGrades: string[] = [];
    for (let index = 0; index < childCount; index += 1) {
      const childNumber = index + 1;
      childDetails[`Child ${childNumber} Age`] = get(
        `child-${childNumber}-age`
      );
      childDetails[`Child ${childNumber} Grade Applying For`] = get(
        `child-${childNumber}-grade`
      );
      childDetails[`Child ${childNumber} Current School`] = get(
        `child-${childNumber}-current-school`
      );
      childGrades.push(get(`child-${childNumber}-grade`));
    }

    const data = {
      "Parent / Guardian Name": `${get("guardian-title")} ${get("guardian-name")}`,
      "Number of Children": String(childCount),
      Nationality: get("nationality"),
      ...childDetails,
      "Primary Phone Number": get("primary-phone"),
      "Alternative Phone Number": get("alternative-phone"),
      Email: email,
      "Street Address": get("street-address"),
      City: get("city") === "__other__" ? get("other-city") : get("city"),
      "State": get("state"),
      Country: get("country") === "Other" ? get("other-country") : get("country"),
      "Postal / ZIP Code": get("postal-code"),
      "How they heard about us": get("referral"),
      "Interested in": interests,
      "Preferred Time to Contact": get("preferred-time"),
      Message: get("message"),
    };

    const subject = `New school interest: ${childCount} child${childCount === 1 ? "" : "ren"} (${childGrades.join(", ")})`;

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: subject,
          _template: "table",
          _captcha: "false",
          ...data,
          email: d.get("email"), // used as Reply-To
        }),
      });
      const json = await res.json();
      if (!res.ok || String(json.success) !== "true") {
        throw new Error(json.message || "Something went wrong.");
      }
      form.reset();
      setChildCount(1);
      setActiveStep(1);
      setGuardianName("");
      setStateName("");
      setPrimaryPhone("");
      setAlternativePhone("");
      setPostalCode("");
      setCountry("");
      setOtherCountry("");
      setCity("");
      setOtherCity("");
      setStatus("success");
    } catch (err) {
      if (err instanceof TypeError) {
        // Network blocked the request: fall back to the visitor's email app
        const body = Object.entries(data)
          .map(([k, v]) => `${k}: ${v}`)
          .join("\r\n")
          .slice(0, 1800);

        setGmailUrl(
          `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(TO)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
        );
        setStatus("fallback");
        window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      } else {
        setError((err as Error).message);
        setStatus("error");
      }
    }
  }

  return (
    <form
      id="interest-form"
      ref={formRef}
      onSubmit={onSubmit}
      className="relative rounded-2xl border border-[#e7e4dc] bg-white p-5 shadow-[0_8px_30px_rgba(7,23,43,0.06)] sm:p-6"
    >
      {/* Honeypot: hidden from people, bots fill it in */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <nav aria-label="Form progress" className="mb-7">
        <ol className="grid grid-cols-3">
          {formSteps.map((step, index) => {
            const stepNumber = index + 1;
            const isActive = stepNumber === activeStep;
            const isComplete = stepNumber < activeStep;

            return (
              <li
                key={step}
                className="relative flex min-w-0 flex-col items-center text-center"
              >
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className={`absolute left-[-50%] top-4 z-0 h-0.5 w-full ${
                      index < activeStep ? "bg-[#3b82f6]" : "bg-[#e2e8f0]"
                    }`}
                  />
                )}
                <button
                  type="button"
                  onClick={() => navigateToStep(stepNumber)}
                  disabled={
                    status === "sending" || stepNumber > activeStep + 1
                  }
                  aria-current={isActive ? "step" : undefined}
                  aria-label={`Step ${stepNumber}: ${step}`}
                  className="relative z-10 flex min-w-0 flex-col items-center gap-2 disabled:cursor-not-allowed"
                >
                  <span
                    aria-hidden="true"
                    className={`flex size-8 items-center justify-center rounded-full text-[13px] font-bold transition-colors sm:size-9 ${
                      isActive
                        ? "bg-gold text-ink ring-4 ring-gold/15"
                        : isComplete
                          ? "bg-[#dbeafe] text-[#1d4ed8]"
                          : "bg-[#eef0f3] text-[#778392]"
                    }`}
                  >
                    {isComplete ? "✓" : stepNumber}
                  </span>
                  <span
                    className={`max-w-full px-1 text-[10px] font-semibold leading-tight sm:text-[11px] ${
                      isActive
                        ? "text-ink"
                        : isComplete
                          ? "text-[#1d4ed8]"
                          : "text-[#778392]"
                    }`}
                  >
                    {step}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <section
        aria-labelledby="family-heading"
        data-step="1"
        hidden={activeStep !== 1}
      >
        <h2
          id="family-heading"
          className="font-display text-[22px] font-bold leading-tight text-ink"
        >
          Parent /Guardian & Student Details
        </h2>
        <p className="mt-2 text-[13px] leading-5 text-[#657386]">
          Tell us about your family and the student or students you are
          considering for admission.
        </p>
        <div className="mt-4 grid gap-x-5 gap-y-4 sm:grid-cols-2">
          <label htmlFor="guardian-title" className={labelClassName}>
            Title (Mr./Mrs./Ms.):
            <span aria-hidden="true" className="ml-1 text-red-600">
              *
            </span>
            <select
              id="guardian-title"
              name="guardian-title"
              required
              defaultValue=""
              className={`${inputBase} h-11 font-normal`}
            >
              <option value="" disabled>
                Select title
              </option>
              <option value="Mr.">Mr.</option>
              <option value="Mrs.">Mrs.</option>
              <option value="Ms.">Ms.</option>
            </select>
          </label>
          <FormInput
            id="guardian-name"
            label="Parent /Guardian Name:"
            placeholder="Enter parent or guardian’s full name"
            value={guardianName}
            onChange={(event) =>
              setGuardianName(filterLettersAndSpaces(event.currentTarget.value))
            }
          />
          <label htmlFor="child-count" className={labelClassName}>
            Number of Children:
            <span aria-hidden="true" className="ml-1 text-red-600">
              *
            </span>
            <select
              id="child-count"
              name="child-count"
              value={childCount}
              onChange={(event) => setChildCount(Number(event.target.value))}
              required
              className={`${inputBase} h-11 font-normal`}
            >
              {[1, 2, 3, 4, 5].map((count) => (
                <option key={count} value={count}>
                  {count}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {Array.from({ length: childCount }, (_, index) => {
            const childNumber = index + 1;
            const ageId = `child-${childNumber}-age`;
            const gradeId = `child-${childNumber}-grade`;
            const schoolId = `child-${childNumber}-current-school`;
            const singleChild = childCount === 1;

            return (
              <div
                key={ageId}
                className={`grid content-start gap-x-4 gap-y-3 rounded-xl border border-[#e5e8eb] bg-[#fbfaf7] p-3 sm:p-4 ${singleChild ? "sm:col-span-2 sm:grid-cols-2 lg:grid-cols-3" : ""}`}
              >
                <div
                  className={`flex items-center gap-3 ${singleChild ? "sm:col-span-2 lg:col-span-3" : ""}`}
                >
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#f3e8cf] text-[12px] font-bold text-ink">
                    {childNumber}
                  </span>
                  <h3 className="text-[14px] font-semibold text-ink">
                    Child {childNumber}
                  </h3>
                </div>
                <label htmlFor={ageId} className={labelClassName}>
                  Child {childNumber} Age:
                  <span aria-hidden="true" className="ml-1 text-red-600">
                    *
                  </span>
                  <select
                    id={ageId}
                    name={ageId}
                    required
                    defaultValue=""
                    className={`${inputBase} h-11 font-normal`}
                  >
                    <option value="" disabled>
                      Select age
                    </option>
                    {childAgeOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
                <FormInput
                  id={gradeId}
                  label={`Child ${childNumber} Grade Applying For:`}
                  placeholder="Enter the grade you are considering"
                />
                <div
                  className={singleChild ? "sm:col-span-2 lg:col-span-1" : ""}
                >
                  <FormInput
                    id={schoolId}
                    label={`Child ${childNumber} Current School:`}
                    placeholder="Enter current school"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section
        aria-labelledby="contact-heading"
        data-step="2"
        hidden={activeStep !== 2}
        className="mt-5 border-t border-[#d9dcde] pt-5"
      >
        <h2
          id="contact-heading"
          className="font-display text-[22px] font-bold leading-tight text-ink"
        >
          Let&apos;s Stay in Touch
        </h2>
        <p className="mt-2 text-[13px] leading-5 text-[#657386]">
          How can our admissions team reach you?
        </p>
        <div className="mt-4 grid gap-x-5 gap-y-4 sm:grid-cols-2">
          <FormInput
            id="primary-phone"
            label="Primary Phone Number:"
            placeholder="Digits only, including country code"
            type="tel"
            value={primaryPhone}
            inputMode="numeric"
            onChange={(event) =>
              setPrimaryPhone(event.currentTarget.value.replace(/\D/g, ""))
            }
          />
          <FormInput
            id="alternative-phone"
            label="Alternative Phone Number:"
            placeholder="Digits only, including country code"
            type="tel"
            required={false}
            value={alternativePhone}
            inputMode="numeric"
            onChange={(event) =>
              setAlternativePhone(
                event.currentTarget.value.replace(/\D/g, "")
              )
            }
          />
          <FormInput
            id="email"
            label="Email Address:"
            placeholder="you@example.com"
            type="email"
            required
          />
          <FormInput
            id="street-address"
            label="Street Address:"
            placeholder="Enter your street address"
            required
          />
          <label htmlFor="country" className={labelClassName}>
            Country:
            <span aria-hidden="true" className="ml-1 text-red-600">
              *
            </span>
            <select
              id="country"
              name="country"
              value={country}
              onChange={(event) => {
                setCountry(event.currentTarget.value);
                setCity("");
                setOtherCity("");
              }}
              required
              className={`${inputBase} h-11 font-normal`}
            >
              <option value="" disabled>
                Select country
              </option>
              {countryOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.value}
                </option>
              ))}
            </select>
          </label>
          <label htmlFor="nationality" className={labelClassName}>
            Nationality:
            <span aria-hidden="true" className="ml-1 text-red-600">
              *
            </span>
            <select
              id="nationality"
              name="nationality"
              value={selectedCountry?.nationality ?? ""}
              required={Boolean(country)}
              disabled={!country}
              className={`${inputBase} h-11 font-normal`}
            >
              <option value="" disabled>
                {country ? "Select nationality" : "Choose a country first"}
              </option>
              {selectedCountry && (
                <option value={selectedCountry.nationality}>
                  {selectedCountry.nationality}
                </option>
              )}
            </select>
          </label>
          {country === "Other" && (
            <FormInput
              id="other-country"
              label="Enter Country:"
              placeholder="Enter your country"
              value={otherCountry}
              onChange={(event) =>
                setOtherCountry(filterLettersAndSpaces(event.currentTarget.value))
              }
            />
          )}
          <label htmlFor="city" className={labelClassName}>
            City:
            <span aria-hidden="true" className="ml-1 text-red-600">
              *
            </span>
            <select
              id="city"
              name="city"
              value={city}
              onChange={(event) => {
                setCity(event.currentTarget.value);
                setOtherCity("");
              }}
              required
              disabled={!country}
              className={`${inputBase} h-11 font-normal`}
            >
              <option value="" disabled>
                {country ? "Select city" : "Choose a country first"}
              </option>
              {selectedCountry?.cities.map((cityOption) => (
                <option key={cityOption} value={cityOption}>
                  {cityOption}
                </option>
              ))}
              {country && (
                <option value="__other__">Other (enter city)</option>
              )}
            </select>
          </label>
          {city === "__other__" && (
            <FormInput
              id="other-city"
              label="Enter City:"
              placeholder="Enter your city"
              value={otherCity}
              onChange={(event) =>
                setOtherCity(filterLettersAndSpaces(event.currentTarget.value))
              }
            />
          )}
          <FormInput
            id="state"
            label="State:"
            placeholder="Enter your state"
            required
            value={stateName}
            onChange={(event) =>
              setStateName(filterLettersAndSpaces(event.currentTarget.value))
            }
          />
          <FormInput
            id="postal-code"
            label="Postal /ZIP Code:"
            placeholder="Digits only"
            required
            value={postalCode}
            inputMode="numeric"
            onChange={(event) =>
              setPostalCode(event.currentTarget.value.replace(/\D/g, ""))
            }
          />
        </div>
      </section>

      <section
        aria-labelledby="additional-heading"
        data-step="3"
        hidden={activeStep !== 3}
        className="@container border-t border-[#d9dcde] pt-5"
      >
        <h2
          id="additional-heading"
          className="font-display text-[22px] font-bold leading-tight text-ink"
        >
          Additional Information
        </h2>
        <div className="mt-5 space-y-5">
          <fieldset>
            <legend className={labelClassName}>
              How did you hear about us?
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {referralOptions.map((option) => (
                <label
                  key={option}
                  className="inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-lg border border-[#e5e8eb] px-3 py-2 text-[12px] text-ink transition-colors hover:border-gold/60 hover:bg-[#fbfaf7]"
                >
                  <input
                    type="radio"
                    name="referral"
                    value={option}
                    required
                    className="size-3.5 accent-[#c99a3b]"
                  />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset aria-required="true">
            <legend
              className={`${labelClassName} flex items-center justify-between gap-2`}
            >
              <span>
                Interested In:
                <span aria-hidden="true" className="ml-1 text-red-600">
                  *
                </span>
              </span>
              <span className="text-[11px] text-[#778392]">
                Select all that apply
              </span>
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {interestOptions.map((interest) => (
                <label
                  key={interest}
                  className="inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-lg border border-[#e5e8eb] px-3 py-2 text-[12px] text-ink transition-colors hover:border-gold/60 hover:bg-[#fbfaf7]"
                >
                  <input
                    type="checkbox"
                    name="interests"
                    value={interest}
                    className="size-3.5 shrink-0 rounded-sm accent-[#c99a3b]"
                  />
                  {interest}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="mt-5">
          <FormInput
            id="preferred-time"
            label="Preferred Time to Contact:"
            placeholder="e.g. Weekdays, 3–5 pm — include your time zone"
            required={false}
          />
        </div>

        <label
          htmlFor="message"
          className={`${labelClassName} mt-5 block`}
        >
          Any Message /Question:
          <textarea
            id="message"
            name="message"
            placeholder="Tell us what you would like to know..."
            rows={3}
            maxLength={5000}
            required
            className={`${inputBase} min-h-[100px] resize-y py-3 font-normal`}
          />
        </label>
      </section>

      <div className="mt-7 flex items-center justify-between gap-3">
        {activeStep > 1 ? (
          <button
            type="button"
            onClick={() => navigateToStep(activeStep - 1)}
            disabled={status === "sending"}
            className="min-h-11 rounded-full border border-[#d4d8da] px-5 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:bg-[#f5f6f7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Back
          </button>
        ) : (
          <span />
        )}
        {activeStep < formSteps.length ? (
          <button
            type="button"
            onClick={() => navigateToStep(activeStep + 1)}
            disabled={status === "sending"}
            className="ml-auto min-h-11 rounded-full bg-gold px-6 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Continue
          </button>
        ) : (
          <button
            type="submit"
            disabled={status === "sending"}
            className="ml-auto min-h-11 rounded-full bg-gold px-6 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:bg-amber-400 disabled:cursor-wait disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {status === "sending"
              ? "Sending..."
              : "Submit & Our Admissions Team Will Contact You Shortly."}
          </button>
        )}
      </div>

      {/* Only takes up space after a submit attempt */}
      <div aria-live="polite">
        {status === "success" && (
          <p className="mt-4 rounded-md bg-green-50 px-3 py-2.5 text-[13px] font-semibold text-green-700 ring-1 ring-green-200">
            Thank you! Your details have been sent. Our admissions team will
            contact you shortly.
          </p>
        )}
        {status === "fallback" && (
          <p className="mt-4 rounded-md bg-blue-50 px-3 py-2.5 text-[13px] text-ink ring-1 ring-blue-200">
            <span className="font-semibold">We couldn’t send directly,</span>{" "}
            so we opened your email app with your message. Press{" "}
            <span className="font-semibold">Send</span> there to finish.
            Nothing opened?{" "}
            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline"
            >
              Send with Gmail instead
            </a>
            .
          </p>
        )}
        {status === "error" && (
          <p className="mt-4 rounded-md bg-red-50 px-3 py-2.5 text-[13px] font-semibold text-red-600 ring-1 ring-red-200">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}