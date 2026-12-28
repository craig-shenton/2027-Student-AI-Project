import { randomUUID } from 'node:crypto';
import { Router } from 'express';

const questions = [
  {
    field: 'name', label: 'What is your name?', summary: 'Name',
    inputs: [
      { id: 'firstName', label: 'First name', autocomplete: 'given-name', max: 100 },
      { id: 'lastName', label: 'Last name', autocomplete: 'family-name', max: 100 },
    ],
  },
  {
    field: 'address', label: 'What is your UK address?', summary: 'Postal address',
    inputs: [
      { id: 'addressLine1', label: 'Address line 1', autocomplete: 'address-line1', max: 200 },
      { id: 'addressLine2', label: 'Address line 2', autocomplete: 'address-line2', max: 200, optional: true },
      { id: 'town', label: 'Town or city', autocomplete: 'address-level2', max: 100, classes: 'govuk-!-width-two-thirds' },
      { id: 'county', label: 'County', max: 100, optional: true, classes: 'govuk-!-width-two-thirds' },
      { id: 'postcode', label: 'Postcode', autocomplete: 'postal-code', max: 10, classes: 'govuk-input--width-10' },
    ],
  },
  {
    field: 'email', label: 'What is your email address?', summary: 'Email address',
    inputs: [
      { id: 'email', label: 'Email address', autocomplete: 'email', type: 'email', max: 254 },
    ],
  },
  {
    field: 'telephone', label: 'What is your telephone number? (optional)', summary: 'Telephone number',
    hint: 'Add a number if you could be contacted by phone about these details. Use a fictional number.',
    inputs: [
      { id: 'telephone', label: 'Telephone number', autocomplete: 'tel', type: 'tel', max: 80, optional: true },
    ],
  },
];

function validate(input, answer) {
  if (!answer) return input.optional ? undefined : `Enter your ${input.label.toLowerCase()}`;
  if (answer.length > input.max) return `Enter ${input.max} characters or fewer`;
  if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answer)) {
    return 'Enter an email address in the correct format, like name@example.com';
  }
  if (input.type === 'tel' && (!/^\+?[0-9 ()\p{Pd}]+$/u.test(answer) || answer.replace(/\D/g, '').length < 7)) {
    return 'Enter a telephone number in the correct format';
  }
  if (input.id === 'postcode' && !/^(?:GIR0AA|[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2})$/i.test(answer.replace(/\s/g, ''))) {
    return 'Enter a UK postcode, like SW1A 1AA';
  }
}

function reference(request) {
  return request.headers.cookie?.match(/(?:^|;\s*)submission=([a-f0-9-]{36})(?:;|$)/)?.[1] ?? null;
}

function firstMissing(draft) {
  return questions.find(({ field }) => field === 'email' ? !draft.email : !draft.details[field]);
}

export default function index(database) {
  const router = Router();
  const find = database.prepare('SELECT * FROM submissions WHERE reference = ?');
  const start = database.prepare('INSERT INTO submissions (reference) VALUES (?)');
  const submit = database.prepare('UPDATE submissions SET submitted_at = ? WHERE reference = ? AND submitted_at IS NULL');
  const list = database.prepare(`
    SELECT name, address, email, telephone, submitted_at
    FROM submissions
    WHERE submitted_at IS NOT NULL
    ORDER BY submitted_at DESC, id DESC
  `);

  function loadDraft(request, response, next) {
    const draft = find.get(reference(request));
    if (!draft) return response.redirect(303, '/');
    if (draft.submitted_at) return response.redirect(303, '/confirmation');

    response.set('Cache-Control', 'no-store');
    response.locals.draft = { ...draft, details: JSON.parse(draft.details ?? '{}') };
    next();
  }

  router.get('/', (_request, response) => response.render('index.njk'));
  router.post('/start', (_request, response) => {
    const id = randomUUID();
    start.run(id);
    response.cookie('submission', id, { httpOnly: true, sameSite: 'strict' });
    response.redirect(303, '/name');
  });

  for (const question of questions) {
    const { field, inputs } = question;
    const update = database.prepare(`
      UPDATE submissions
      SET ${field} = ?, details = json_set(coalesce(details, '{}'), ?, json(?))
      WHERE reference = ? AND submitted_at IS NULL
    `);

    router.get(`/${field}`, loadDraft, (_request, response) => {
      const { draft } = response.locals;
      const values = draft.details[field] ?? { email: draft.email };
      response.render('question.njk', { question, values });
    });
    router.post(`/${field}`, loadDraft, (request, response) => {
      const values = {};
      const answers = {};
      const errors = {};
      const errorList = [];
      for (const input of inputs) {
        const { id } = input;
        const value = request.body?.[id];
        values[id] = typeof value === 'string' ? value : '';
        answers[id] = values[id].trim();
        const error = validate(input, answers[id]);
        if (error) {
          errors[id] = { text: error };
          errorList.push({ text: error, href: `#${id}` });
        }
      }

      if (errorList.length) {
        return response.status(400).render('question.njk', { question, values, errors, errorList });
      }

      const { draft } = response.locals;
      const formatted = Object.values(answers).filter(Boolean).join(field === 'address' ? '\n' : ' ');
      update.run(formatted, `$.${field}`, JSON.stringify(answers), draft.reference);
      draft[field] = formatted;
      draft.details[field] = answers;
      const missing = firstMissing(draft);
      response.redirect(303, missing ? `/${missing.field}` : '/review');
    });
  }

  router.get('/review', loadDraft, (_request, response) => {
    const { draft } = response.locals;
    const missing = firstMissing(draft);
    if (missing) return response.redirect(303, `/${missing.field}`);
    response.render('review.njk', { questions });
  });

  router.post('/submit', loadDraft, (_request, response) => {
    const { draft } = response.locals;
    const missing = firstMissing(draft);
    if (missing) return response.redirect(303, `/${missing.field}`);
    submit.run(new Date().toISOString(), draft.reference);
    response.redirect(303, '/confirmation');
  });

  router.get('/confirmation', (request, response) => {
    const submission = find.get(reference(request));
    if (!submission?.submitted_at) return response.redirect(303, '/');
    response.set('Cache-Control', 'no-store').render('confirmation.njk', { submission });
  });

  router.get('/submissions', (_request, response) => {
    response.set('Cache-Control', 'no-store').render('submissions.njk', { submissions: list.all(), submissionsPage: true });
  });

  return router;
}
