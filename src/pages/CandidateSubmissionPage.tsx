import { useState, type FormEvent } from 'react';
import { Page } from './Pages';
import './CandidateSubmission.css';

type CandidateDetails = {
  name: string;
  gender: string;
  emailAddress: string;
  position: string;
};

const STORAGE_KEY = 'kwankura-candidate-submissions-v1';
const positions = [
  'President',
  'Governor',
  'Senator',
  'Woman Representative',
  'Member of National Assembly',
  'Member of County Assembly',
];

export function CandidateSubmissionPage() {
  const [details, setDetails] = useState<CandidateDetails>({
    name: '',
    gender: '',
    emailAddress: '',
    position: '',
  });
  const [notice, setNotice] = useState('');

  function updateField(field: keyof CandidateDetails, value: string) {
    setDetails((current) => ({ ...current, [field]: value }));
    setNotice('');
  }

  function submitCandidate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const existing: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]');
      const submissions = Array.isArray(existing) ? existing : [];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...submissions, details]));
      setDetails({ name: '', gender: '', emailAddress: '', position: '' });
      setNotice('Candidate details submitted successfully.');
    } catch {
      setNotice('Unable to save this submission in browser storage. Please try again.');
    }
  }

  return (
    <Page title="Submit candidate details" description="Share a candidate record for review. The form requests only the four details shown below.">
      <section className="panel candidate-submission" aria-label="Candidate details form">
        <p className="candidate-data-note">Only name, gender, email address, and position are collected. Submissions are stored locally in this browser for this prototype; they are not sent to a server or verified.</p>
        <form onSubmit={submitCandidate}>
          <label htmlFor="candidate-name">Name</label>
          <input id="candidate-name" name="name" autoComplete="name" required maxLength={120} value={details.name} onChange={(event) => updateField('name', event.target.value)} />

          <label htmlFor="candidate-gender">Gender</label>
          <select id="candidate-gender" name="gender" required value={details.gender} onChange={(event) => updateField('gender', event.target.value)}>
            <option value="" disabled>Select gender</option>
            <option value="Woman">Woman</option>
            <option value="Man">Man</option>
            <option value="Non-binary">Non-binary</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>

          <label htmlFor="candidate-email">Email address</label>
          <input id="candidate-email" name="emailAddress" type="email" autoComplete="email" required maxLength={254} value={details.emailAddress} onChange={(event) => updateField('emailAddress', event.target.value)} />

          <label htmlFor="candidate-position">Position</label>
          <select id="candidate-position" name="position" required value={details.position} onChange={(event) => updateField('position', event.target.value)}>
            <option value="" disabled>Select position</option>
            {positions.map((position) => <option key={position} value={position}>{position}</option>)}
          </select>

          <button type="submit" className="primary-btn">Submit candidate details</button>
        </form>
        {notice && <p className="candidate-submit-notice" role="status" aria-live="polite">{notice}</p>}
      </section>
    </Page>
  );
}
