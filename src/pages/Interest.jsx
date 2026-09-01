import { useState } from "react";

function Interest({ isModal = false, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSubmitting(true);
    setSubmitError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const interests = formData.getAll("interest");

    const payload = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      institution: formData.get("institution"),
      role: formData.get("role"),
      interests,
      source: "AAMC kiosk",
    };

    try {
      const response = await fetch("/api/interest", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setSubmitted(true);
      form.reset();
    } catch (error) {
      console.error(error);

      setSubmitError(
        "We couldn't save your information. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <main className={isModal ? "interest-page interest-page-modal" : "interest-page"}>
        <section className="interest-success">
          <div className="success-icon">✓</div>

          <p className="eyebrow">Thank you</p>

          <h1>Thanks for your interest.</h1>

          <p>
            Your information has been received. NBME may use the contact
            information you provided to follow up about this exploratory API
            concept.
          </p>

          <button
  className="primary-button"
  onClick={() => {
    if (isModal && onClose) {
      onClose();
    } else {
      window.location.hash = "home";
    }
  }}
>
  {isModal ? "Close" : "Return to demo"}
</button>
        </section>
      </main>
    );
  }

  return (
    <main className={isModal ? "interest-page interest-page-modal" : "interest-page"}>
      <section className="interest-intro">
        <p className="eyebrow">Stay connected</p>

        <h1>Interested in learning more?</h1>

        <p>
          Tell us a little about you and your institution as we continue
          exploring automated assessment data delivery for medical schools.
        </p>
      </section>

      <form className="interest-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="firstName">First name</label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="lastName">Last name</label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              required
            />
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="email">Work email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="institution">Institution</label>
          <input
            id="institution"
            name="institution"
            type="text"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="role">Your role</label>

          <select
            id="role"
            name="role"
            required
            defaultValue=""
          >
            <option value="" disabled>
              Select your role
            </option>

            <option value="academic-support">
              Academic / Student Support
            </option>

            <option value="assessment">
              Assessment
            </option>

            <option value="curriculum">
              Curriculum
            </option>

            <option value="it-data">
              IT / Data
            </option>

            <option value="leadership">
              Institutional Leadership
            </option>

            <option value="other">
              Other
            </option>
          </select>
        </div>

        <fieldset className="interest-options">
          <legend>What interests you?</legend>

          <p>Select any that apply.</p>

          <label>
            <input
              type="checkbox"
              name="interest"
              value="student"
            />
            <span>Student-focused use cases</span>
          </label>

          <label>
            <input
              type="checkbox"
              name="interest"
              value="curriculum"
            />
            <span>Curriculum and cohort use cases</span>
          </label>

          <label>
            <input
              type="checkbox"
              name="interest"
              value="integration"
            />
            <span>Integrating NBME data into our systems</span>
          </label>

          <label>
            <input
              type="checkbox"
              name="interest"
              value="api"
            />
            <span>Learning more about the API concept</span>
          </label>
        </fieldset>

        {submitError && (
          <p className="interest-error">
            {submitError}
          </p>
        )}

        <button
          className="interest-submit"
          type="submit"
          disabled={submitting}
        >
          {submitting ? "Submitting..." : "Submit interest"}
        </button>

        <p className="interest-note">
          This is an exploratory concept and does not represent enrollment in
          an available product or early access program. Information submitted
          here may be retained by NBME for follow-up related to this concept.
        </p>
      </form>
    </main>
  );
}

export default Interest;