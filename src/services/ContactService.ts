import { Repository } from 'typeorm';
import { AppDataSource } from '../database/connection';
import { Contact } from '../entities/Contact';

export class ContactService {
  private contactRepository: Repository<Contact>;

  constructor() {
    this.contactRepository = AppDataSource.getRepository(Contact);
  }

  async createContact(contactData: Partial<Contact>) {
    try {
      // Check if contact already exists
      if (contactData.email) {
        const existingContact = await this.contactRepository.findOne({
          where: { email: contactData.email }
        });

        if (existingContact) {
          throw new Error('Contact already exists with this email');
        }
      }

      const contact = this.contactRepository.create(contactData);
      return await this.contactRepository.save(contact);
    } catch (error) {
      throw error;
    }
  }

  async getContacts(page: number = 1, limit: number = 50, search?: string) {
    try {
      const queryBuilder = this.contactRepository.createQueryBuilder('contact');

      if (search) {
        queryBuilder.where(
          'contact.firstName LIKE :search OR contact.lastName LIKE :search OR contact.email LIKE :search OR contact.company LIKE :search',
          { search: `%${search}%` }
        );
      }

      const [contacts, total] = await queryBuilder
        .skip((page - 1) * limit)
        .take(limit)
        .orderBy('contact.createdAt', 'DESC')
        .getManyAndCount();

      return {
        contacts,
        total,
        page,
        totalPages: Math.ceil(total / limit),
      };
    } catch (error) {
      throw error;
    }
  }

  async getContactById(id: number) {
    try {
      const contact = await this.contactRepository.findOne({
        where: { id }
      });

      if (!contact) {
        throw new Error('Contact not found');
      }

      return contact;
    } catch (error) {
      throw error;
    }
  }

  async updateContact(id: number, updateData: Partial<Contact>) {
    try {
      await this.contactRepository.update(id, updateData);
      return await this.getContactById(id);
    } catch (error) {
      throw error;
    }
  }

  async deleteContact(id: number) {
    try {
      const contact = await this.getContactById(id);
      await this.contactRepository.delete(id);
      return { message: 'Contact deleted successfully' };
    } catch (error) {
      throw error;
    }
  }

  async getContactsByTags(tags: string[]) {
    try {
      const queryBuilder = this.contactRepository.createQueryBuilder('contact');

      tags.forEach((tag, index) => {
        queryBuilder.andWhere(
          `JSON_CONTAINS(contact.tags, :tag${index})`,
          { [`tag${index}`]: JSON.stringify(tag) }
        );
      });

      return await queryBuilder.getMany();
    } catch (error) {
      throw error;
    }
  }

  async getContactStats() {
    try {
      const total = await this.contactRepository.count();
      const subscribed = await this.contactRepository.count({
        where: { isSubscribed: true }
      });
      
      return {
        total,
        subscribed,
        unsubscribed: total - subscribed,
      };
    } catch (error) {
      throw error;
    }
  }
}
