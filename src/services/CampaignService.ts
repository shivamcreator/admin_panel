import { Repository } from 'typeorm';
import { AppDataSource } from '../database/connection';
import { Campaign, CampaignStatus, CampaignType } from '../entities/Campaign';

export class CampaignService {
  private campaignRepository: Repository<Campaign>;

  constructor() {
    this.campaignRepository = AppDataSource.getRepository(Campaign);
  }

  async createCampaign(campaignData: {
    name: string;
    description?: string;
    type: CampaignType;
    budget?: number;
    content?: string;
    settings?: object;
    userId: number;
  }) {
    try {
      const campaign = this.campaignRepository.create(campaignData);
      return await this.campaignRepository.save(campaign);
    } catch (error) {
      throw error;
    }
  }

  async getCampaigns(userId?: number, status?: CampaignStatus, type?: CampaignType) {
    try {
      const queryBuilder = this.campaignRepository.createQueryBuilder('campaign')
        .leftJoinAndSelect('campaign.user', 'user');

      if (userId) {
        queryBuilder.where('campaign.userId = :userId', { userId });
      }

      if (status) {
        queryBuilder.andWhere('campaign.status = :status', { status });
      }

      if (type) {
        queryBuilder.andWhere('campaign.type = :type', { type });
      }

      return await queryBuilder.getMany();
    } catch (error) {
      throw error;
    }
  }

  async getCampaignById(id: number, userId?: number) {
    try {
      const queryBuilder = this.campaignRepository.createQueryBuilder('campaign')
        .leftJoinAndSelect('campaign.user', 'user')
        .where('campaign.id = :id', { id });

      if (userId) {
        queryBuilder.andWhere('campaign.userId = :userId', { userId });
      }

      return await queryBuilder.getOne();
    } catch (error) {
      throw error;
    }
  }

  async updateCampaign(id: number, updateData: Partial<Campaign>, userId?: number) {
    try {
      const campaign = await this.getCampaignById(id, userId);
      
      if (!campaign) {
        throw new Error('Campaign not found');
      }

      await this.campaignRepository.update(id, updateData);
      return await this.getCampaignById(id, userId);
    } catch (error) {
      throw error;
    }
  }

  async deleteCampaign(id: number, userId?: number) {
    try {
      const campaign = await this.getCampaignById(id, userId);
      
      if (!campaign) {
        throw new Error('Campaign not found');
      }

      await this.campaignRepository.delete(id);
      return { message: 'Campaign deleted successfully' };
    } catch (error) {
      throw error;
    }
  }

  async updateCampaignStats(id: number, stats: {
    sent?: number;
    opened?: number;
    clicked?: number;
  }) {
    try {
      await this.campaignRepository.update(id, stats);
      return await this.getCampaignById(id);
    } catch (error) {
      throw error;
    }
  }

  async getCampaignAnalytics(userId?: number) {
    try {
      const queryBuilder = this.campaignRepository.createQueryBuilder('campaign');

      if (userId) {
        queryBuilder.where('campaign.userId = :userId', { userId });
      }

      const campaigns = await queryBuilder.getMany();

      const analytics = {
        totalCampaigns: campaigns.length,
        activeCampaigns: campaigns.filter(c => c.status === CampaignStatus.ACTIVE).length,
        completedCampaigns: campaigns.filter(c => c.status === CampaignStatus.COMPLETED).length,
        totalSent: campaigns.reduce((sum, c) => sum + c.sent, 0),
        totalOpened: campaigns.reduce((sum, c) => sum + c.opened, 0),
        totalClicked: campaigns.reduce((sum, c) => sum + c.clicked, 0),
        totalBudget: campaigns.reduce((sum, c) => sum + Number(c.budget), 0),
      };

      return analytics;
    } catch (error) {
      throw error;
    }
  }
}
