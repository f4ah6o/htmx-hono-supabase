import { Hono } from 'hono';
import { getConnection, createDirectConnection, createHyperdriveConnection } from './db/connection';
import { ContactService } from './services/contacts';
import { BenchmarkService } from './services/benchmark';
import { ContactsList, ContactsTable, ContactForm } from './views/contacts';
import { BenchmarkPage, BenchmarkResults } from './views/benchmark';
import type { Env, ContactInput } from './types';

const app = new Hono<{ Bindings: Env }>();

// Home page - list all contacts
app.get('/', async (c) => {
  const sql = getConnection(c.env);
  const contactService = new ContactService(sql);

  const search = c.req.query('search');
  const contacts = await contactService.getAll(search);
  const totalCount = await contactService.count();

  return c.html(
    <ContactsList contacts={contacts} search={search} totalCount={totalCount} />
  );
});

// Get contacts (for htmx search)
app.get('/contacts', async (c) => {
  const sql = getConnection(c.env);
  const contactService = new ContactService(sql);

  const search = c.req.query('search');
  const contacts = await contactService.getAll(search);

  return c.html(<ContactsTable contacts={contacts} />);
});

// New contact form
app.get('/contacts/new', async (c) => {
  return c.html(<ContactForm />);
});

// Create contact
app.post('/contacts', async (c) => {
  const sql = getConnection(c.env);
  const contactService = new ContactService(sql);

  const formData = await c.req.parseBody();
  const input: ContactInput = {
    first_name: formData.first_name as string,
    last_name: formData.last_name as string,
    email: formData.email as string,
    phone: formData.phone as string || undefined,
  };

  // Validation
  const errors: Record<string, string> = {};

  if (!input.first_name || input.first_name.trim() === '') {
    errors.first_name = 'First name is required';
  }

  if (!input.last_name || input.last_name.trim() === '') {
    errors.last_name = 'Last name is required';
  }

  if (!input.email || input.email.trim() === '') {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
    errors.email = 'Invalid email format';
  } else if (await contactService.emailExists(input.email)) {
    errors.email = 'Email already exists';
  }

  if (Object.keys(errors).length > 0) {
    return c.html(<ContactForm errors={errors} />);
  }

  try {
    await contactService.create(input);
    return c.redirect('/');
  } catch (error) {
    errors.general = error instanceof Error ? error.message : 'Failed to create contact';
    return c.html(<ContactForm errors={errors} />);
  }
});

// Edit contact form
app.get('/contacts/:id/edit', async (c) => {
  const sql = getConnection(c.env);
  const contactService = new ContactService(sql);

  const id = parseInt(c.req.param('id'));
  const contact = await contactService.getById(id);

  if (!contact) {
    return c.text('Contact not found', 404);
  }

  return c.html(<ContactForm contact={contact} />);
});

// Update contact
app.put('/contacts/:id', async (c) => {
  const sql = getConnection(c.env);
  const contactService = new ContactService(sql);

  const id = parseInt(c.req.param('id'));
  const contact = await contactService.getById(id);

  if (!contact) {
    return c.text('Contact not found', 404);
  }

  const formData = await c.req.parseBody();
  const input: ContactInput = {
    first_name: formData.first_name as string,
    last_name: formData.last_name as string,
    email: formData.email as string,
    phone: formData.phone as string || undefined,
  };

  // Validation
  const errors: Record<string, string> = {};

  if (!input.first_name || input.first_name.trim() === '') {
    errors.first_name = 'First name is required';
  }

  if (!input.last_name || input.last_name.trim() === '') {
    errors.last_name = 'Last name is required';
  }

  if (!input.email || input.email.trim() === '') {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
    errors.email = 'Invalid email format';
  } else if (await contactService.emailExists(input.email, id)) {
    errors.email = 'Email already exists';
  }

  if (Object.keys(errors).length > 0) {
    return c.html(<ContactForm contact={contact} errors={errors} />);
  }

  try {
    await contactService.update(id, input);
    return c.redirect('/');
  } catch (error) {
    errors.general = error instanceof Error ? error.message : 'Failed to update contact';
    return c.html(<ContactForm contact={contact} errors={errors} />);
  }
});

// Delete contact
app.delete('/contacts/:id', async (c) => {
  const sql = getConnection(c.env);
  const contactService = new ContactService(sql);

  const id = parseInt(c.req.param('id'));
  await contactService.delete(id);

  // Return empty response for htmx to swap out the row
  return c.text('', 200);
});

// Benchmark page
app.get('/benchmark', async (c) => {
  const hyperdriveAvailable = !!c.env.HYPERDRIVE;
  return c.html(<BenchmarkPage hyperdriveAvailable={hyperdriveAvailable} />);
});

// Run benchmark
app.post('/benchmark/run', async (c) => {
  const benchmarkService = new BenchmarkService();

  const directSql = createDirectConnection(c.env);
  const hyperdriveSql = c.env.HYPERDRIVE ? createHyperdriveConnection(c.env) : undefined;

  const results = await benchmarkService.runBenchmark(directSql, hyperdriveSql);
  const averages = benchmarkService.calculateAverages(results);

  return c.html(<BenchmarkResults results={results} averages={averages} />);
});

export default app;
