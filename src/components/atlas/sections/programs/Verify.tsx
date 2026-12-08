"use client";

import { useEffect, useRef, useState } from "react";
import type { ProgramsPageData } from "../../programsTypes";
import { DEFAULT_PROGRAMS_PAGE } from "../../programsDefaults";

const UGC_URL = "https://deb.ugc.ac.in/";
const UNI_NAMES = [
  "Lovely Professional University", "Chandigarh University", "Amity University Online",
  "IMT Centre for Distance Learning", "NMIMS Global Access", "Welingkar Institute",
  "Symbiosis Centre for Distance Learning", "ICFAI University", "Jain University",
  "Manipal Academy of Higher Education",
];

interface FormState {
  name: string;
  phone: string;
  email: string;
  programme: string;
  university: string;
  consent: boolean;
}
type Errors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = { name: "", phone: "", email: "", programme: "Online MBA", university: "", consent: false };

function validateField(key: keyof FormState, state: FormState): string {
  switch (key) {
    case "name":
      return state.name.trim().length < 2 ? "Please enter your name." : "";
    case "phone":
      return !/^[6-9]\d{9}$/.test(state.phone) ? "Enter a 10-digit Indian mobile number." : "";
    case "email":
      return state.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(state.email) ? "Check the email address, or leave it blank." : "";
    case "consent":
      return !state.consent ? "Please agree so we can follow up." : "";
    default:
      return "";
  }
}

export default function Verify({
  data,
  stopNumber,
}: {
  data: ProgramsPageData["verify"];
  stopNumber: number;
}) {
  const v = data ?? {};
  const defaults = DEFAULT_PROGRAMS_PAGE.verify!;
  const heading = v.heading || defaults.heading;
  const body = v.body || defaults.body;
  const steps = v.steps?.length ? v.steps : defaults.steps!;
  const redFlags = v.redFlags?.length ? v.redFlags : defaults.redFlags!;

  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [done, setDone] = useState(false);

  function openForm() {
    setDone(false);
    dialogRef.current?.showModal();
    setTimeout(() => nameRef.current?.focus(), 30);
  }
  function closeForm() {
    dialogRef.current?.close();
  }

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const onClose = () => openerRef.current?.focus();
    dlg.addEventListener("close", onClose);
    return () => dlg.removeEventListener("close", onClose);
  }, []);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    const next = { ...form, [key]: value };
    setForm(next);
    if (touched[key]) setErrors((e) => ({ ...e, [key]: validateField(key, next) }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors: Errors = {};
    (["name", "phone", "email", "consent"] as const).forEach((key) => {
      nextErrors[key] = validateField(key, form);
    });
    setErrors(nextErrors);
    setTouched({ name: true, phone: true, email: true, consent: true });
    const firstInvalid = (["name", "phone", "email", "consent"] as const).find((key) => nextErrors[key]);
    if (firstInvalid) {
      const el = document.getElementById(`f-${firstInvalid}`) as HTMLElement | null;
      el?.focus();
      return;
    }
    // Prototype stores nothing — wiring this to the lead CRM is a follow-up,
    // not part of this build (see the "Connect to CRM" flag below).
    window.open(UGC_URL, "_blank", "noopener");
    setForm(EMPTY);
    setTouched({});
    setErrors({});
    setDone(true);
  }

  return (
    <section className="section verify" id="ugc-deb" aria-labelledby="verify-heading">
      <div className="wrap grid">
        <span className="stop right" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div>
          <div className="section-head">
            <h2 id="verify-heading">{heading}</h2>
            <p>{body}</p>
          </div>
          <dl className="card calm defn">
            <dt>UGC-DEB<small>University Grants Commission, Distance Education Bureau</small></dt>
            <dd>The body that approves online and distance programmes in India. Approval is given to a specific university, for a specific programme and mode, for a specific academic year, so it can lapse. A university being &quot;UGC recognised&quot; doesn&apos;t automatically mean its online MBA is approved.</dd>
          </dl>
          <div className="redflags on-navy">
            <h3><svg className="ico"><use href="#i-alert" /></svg>Walk away if</h3>
            <ul>
              {redFlags.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
          </div>
        </div>
        <div>
          <ol className="vsteps">
            {steps.map((s, i) => (
              <li className="card" key={i}>
                <span className="k" aria-hidden="true">{i + 1}</span>
                <div><h3>{s.title}</h3><p>{s.body}</p></div>
              </li>
            ))}
          </ol>
          <div className="verify__cta">
            <button type="button" className="btn" id="ugc-open" ref={openerRef} aria-haspopup="dialog" onClick={openForm}>
              Open UGC-DEB website <svg className="ico"><use href="#i-ext" /></svg>
            </button>
            <span className="flag" title="Live page says ugcdeb.ac.in. The official site appears to be deb.ugc.ac.in. Confirm before launch.">Confirm URL</span>
          </div>
        </div>
      </div>

      <dialog className="lead" id="ugc-dialog" ref={dialogRef} aria-labelledby="ugc-title" aria-describedby="ugc-desc">
        <div className="lead__bar">
          <span><svg className="ico"><use href="#i-shield" /></svg>Check approval</span>
          <button type="button" className="lead__x" aria-label="Close" onClick={closeForm}><svg className="ico"><use href="#i-x" /></svg></button>
        </div>
        {!done ? (
          <form className="lead__body" id="ugc-form" noValidate onSubmit={handleSubmit}>
            <div className="lead__intro">
              <h2 id="ugc-title">Before we take you to UGC-DEB</h2>
              <p id="ugc-desc">Share a few details and we&apos;ll open the official UGC-DEB website for you. If the list is confusing, a counsellor can walk you through it.</p>
            </div>
            <div className="field">
              <label htmlFor="f-name">Full name <span aria-hidden="true">*</span></label>
              <input id="f-name" ref={nameRef} name="name" type="text" autoComplete="name" required aria-describedby="e-name"
                aria-invalid={!!errors.name || undefined}
                value={form.name} onChange={(e) => update("name", e.target.value)}
                onBlur={() => { setTouched((t) => ({ ...t, name: true })); setErrors((er) => ({ ...er, name: validateField("name", form) })); }} />
              <p className="field__err" id="e-name">{errors.name}</p>
            </div>
            <div className="field">
              <label htmlFor="f-phone">Mobile number <span aria-hidden="true">*</span></label>
              <div className="field__tel">
                <span aria-hidden="true">+91</span>
                <input id="f-phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} required aria-describedby="e-phone"
                  aria-invalid={!!errors.phone || undefined}
                  value={form.phone} onChange={(e) => update("phone", e.target.value.replace(/\D/g, "").slice(0, 10))}
                  onBlur={() => { setTouched((t) => ({ ...t, phone: true })); setErrors((er) => ({ ...er, phone: validateField("phone", form) })); }} />
              </div>
              <p className="field__err" id="e-phone">{errors.phone}</p>
            </div>
            <div className="field">
              <label htmlFor="f-email">Email <small>optional</small></label>
              <input id="f-email" name="email" type="email" autoComplete="email" aria-describedby="e-email"
                aria-invalid={!!errors.email || undefined}
                value={form.email} onChange={(e) => update("email", e.target.value)}
                onBlur={() => { setTouched((t) => ({ ...t, email: true })); setErrors((er) => ({ ...er, email: validateField("email", form) })); }} />
              <p className="field__err" id="e-email">{errors.email}</p>
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="f-prog">Programme you&apos;re checking</label>
                <select id="f-prog" name="programme" value={form.programme} onChange={(e) => update("programme", e.target.value)}>
                  <option>Online MBA</option><option>Distance MBA</option><option>Executive MBA</option><option>Not sure yet</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-uni">University <small>optional</small></label>
                <input id="f-uni" name="university" type="text" list="uni-names" value={form.university} onChange={(e) => update("university", e.target.value)} />
                <datalist id="uni-names">{UNI_NAMES.map((n) => <option value={n} key={n} />)}</datalist>
              </div>
            </div>
            <div className="field field--check">
              <input id="f-consent" name="consent" type="checkbox" required aria-describedby="e-consent"
                aria-invalid={!!errors.consent || undefined}
                checked={form.consent} onChange={(e) => update("consent", e.target.checked)} />
              <label htmlFor="f-consent">I agree that CollegeNCourses may call or WhatsApp me about my enquiry. <a href="/privacy-policy/">Privacy policy</a></label>
              <p className="field__err" id="e-consent">{errors.consent}</p>
            </div>
            <button type="submit" className="btn btn--primary lead__submit">Continue to UGC-DEB website <svg className="ico"><use href="#i-ext" /></svg></button>
            <p className="lead__fine">Opens deb.ugc.ac.in in a new tab, so you won&apos;t lose this page. <span className="flag" title="Wire this form to the CRM / lead endpoint before launch. Prototype stores nothing.">Connect to CRM</span></p>
          </form>
        ) : (
          <div className="lead__done" id="ugc-done" tabIndex={-1}>
            <span className="lead__tick" aria-hidden="true"><svg className="ico"><use href="#i-check" /></svg></span>
            <h2>Thanks. You&apos;re on your way.</h2>
            <p>We&apos;ve opened the UGC-DEB website in a new tab. A counsellor will call you if you&apos;d like help reading the list.</p>
            <p className="lead__fine">Didn&apos;t open? <a href={UGC_URL} target="_blank" rel="noopener">Go to the UGC-DEB website</a></p>
            <button type="button" className="btn" onClick={closeForm}>Back to Programs</button>
          </div>
        )}
      </dialog>
    </section>
  );
}
