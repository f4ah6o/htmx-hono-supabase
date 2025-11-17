import type { Sql } from 'postgres';
import type { Contact, ContactInput } from '../types';

/**
 * Contact service for database operations
 */
export class ContactService {
  constructor(private sql: Sql) {}

  /**
   * Get all contacts with optional search
   */
  async getAll(search?: string): Promise<Contact[]> {
    if (search) {
      const contacts = await this.sql<Contact[]>`
        SELECT * FROM contacts
        WHERE first_name ILIKE ${'%' + search + '%'}
           OR last_name ILIKE ${'%' + search + '%'}
           OR email ILIKE ${'%' + search + '%'}
        ORDER BY last_name, first_name
      `;
      return contacts;
    }

    const contacts = await this.sql<Contact[]>`
      SELECT * FROM contacts
      ORDER BY last_name, first_name
    `;
    return contacts;
  }

  /**
   * Get a single contact by ID
   */
  async getById(id: number): Promise<Contact | null> {
    const [contact] = await this.sql<Contact[]>`
      SELECT * FROM contacts WHERE id = ${id}
    `;
    return contact || null;
  }

  /**
   * Create a new contact
   */
  async create(input: ContactInput): Promise<Contact> {
    const [contact] = await this.sql<Contact[]>`
      INSERT INTO contacts (first_name, last_name, email, phone)
      VALUES (${input.first_name}, ${input.last_name}, ${input.email}, ${input.phone || null})
      RETURNING *
    `;
    return contact;
  }

  /**
   * Update an existing contact
   */
  async update(id: number, input: ContactInput): Promise<Contact | null> {
    const [contact] = await this.sql<Contact[]>`
      UPDATE contacts
      SET first_name = ${input.first_name},
          last_name = ${input.last_name},
          email = ${input.email},
          phone = ${input.phone || null}
      WHERE id = ${id}
      RETURNING *
    `;
    return contact || null;
  }

  /**
   * Delete a contact
   */
  async delete(id: number): Promise<boolean> {
    const result = await this.sql`
      DELETE FROM contacts WHERE id = ${id}
    `;
    return result.count > 0;
  }

  /**
   * Check if email already exists (for validation)
   */
  async emailExists(email: string, excludeId?: number): Promise<boolean> {
    let result;
    if (excludeId) {
      result = await this.sql`
        SELECT id FROM contacts WHERE email = ${email} AND id != ${excludeId}
      `;
    } else {
      result = await this.sql`
        SELECT id FROM contacts WHERE email = ${email}
      `;
    }
    return result.length > 0;
  }

  /**
   * Get total count of contacts
   */
  async count(): Promise<number> {
    const [result] = await this.sql<[{ count: string }]>`
      SELECT COUNT(*) as count FROM contacts
    `;
    return parseInt(result.count);
  }
}
