import type { FC } from 'hono/jsx';
import type { Contact } from '../types';
import { Layout } from './layout';

interface ContactsListProps {
  contacts: Contact[];
  search?: string;
  totalCount: number;
}

export const ContactsList: FC<ContactsListProps> = ({ contacts, search, totalCount }) => {
  return (
    <Layout title="Contact App - Home">
      <h1>Contact App</h1>
      <p class="subtitle">Powered by htmx + Hono + Supabase + Cloudflare Workers</p>

      <div class="stats">
        <div>
          <strong>Total Contacts:</strong> {totalCount}
          {search && <span> (Filtered: {contacts.length})</span>}
        </div>
        <div>
          <a href="/contacts/new" class="btn btn-primary">Add New Contact</a>
          <a href="/benchmark" class="btn btn-secondary benchmark-link">Benchmarks</a>
        </div>
      </div>

      <div class="search-bar">
        <input
          type="text"
          name="search"
          placeholder="Search contacts..."
          value={search || ''}
          hx-get="/contacts"
          hx-trigger="keyup changed delay:300ms"
          hx-target="#contacts-table"
          hx-indicator=".htmx-indicator"
        />
        <span class="htmx-indicator loading">Searching...</span>
      </div>

      <div id="contacts-table">
        <ContactsTable contacts={contacts} />
      </div>
    </Layout>
  );
};

export const ContactsTable: FC<{ contacts: Contact[] }> = ({ contacts }) => {
  if (contacts.length === 0) {
    return (
      <div class="empty-state">
        <p>No contacts found. Add your first contact to get started!</p>
      </div>
    );
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {contacts.map((contact) => (
          <tr id={`contact-${contact.id}`}>
            <td>{contact.first_name} {contact.last_name}</td>
            <td>{contact.email}</td>
            <td>{contact.phone || '-'}</td>
            <td class="actions">
              <a href={`/contacts/${contact.id}/edit`} class="btn btn-primary">Edit</a>
              <button
                class="btn btn-danger"
                hx-delete={`/contacts/${contact.id}`}
                hx-confirm="Are you sure you want to delete this contact?"
                hx-target={`#contact-${contact.id}`}
                hx-swap="outerHTML swap:1s"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

interface ContactFormProps {
  contact?: Contact;
  errors?: Record<string, string>;
}

export const ContactForm: FC<ContactFormProps> = ({ contact, errors = {} }) => {
  const isEdit = !!contact;
  const title = isEdit ? 'Edit Contact' : 'New Contact';
  const action = isEdit ? `/contacts/${contact.id}` : '/contacts';
  const hxAttributes = isEdit
    ? { 'hx-put': action }
    : { 'hx-post': action };

  return (
    <Layout title={title}>
      <h1>{title}</h1>

      <form
        {...hxAttributes}
        hx-target="this"
        hx-swap="outerHTML"
      >
        <div class="form-group">
          <label for="first_name">First Name *</label>
          <input
            type="text"
            id="first_name"
            name="first_name"
            value={contact?.first_name || ''}
            required
          />
          {errors.first_name && <div class="error">{errors.first_name}</div>}
        </div>

        <div class="form-group">
          <label for="last_name">Last Name *</label>
          <input
            type="text"
            id="last_name"
            name="last_name"
            value={contact?.last_name || ''}
            required
          />
          {errors.last_name && <div class="error">{errors.last_name}</div>}
        </div>

        <div class="form-group">
          <label for="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={contact?.email || ''}
            required
          />
          {errors.email && <div class="error">{errors.email}</div>}
        </div>

        <div class="form-group">
          <label for="phone">Phone</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={contact?.phone || ''}
          />
          {errors.phone && <div class="error">{errors.phone}</div>}
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-success">
            {isEdit ? 'Update Contact' : 'Create Contact'}
          </button>
          <a href="/" class="btn btn-secondary">Cancel</a>
        </div>
      </form>
    </Layout>
  );
};
