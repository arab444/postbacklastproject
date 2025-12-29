// In-memory storage for postback data
// Note: This is for demo purposes. Data will be lost on server restart/redeploy

export interface PostbackData {
  subid: string;
  payout: number;
  country: string;
  type: 'lead' | 'click';
  ip: string;
  time: string;
  id?: string;
}

export interface PostbackSettings {
  postbackUrl: string;
}

class PostbackStorage {
  private postbacks: PostbackData[] = [];
  private settings: PostbackSettings = {
    postbackUrl: ''
  };

  addPostback(data: PostbackData): PostbackData {
    const postback: PostbackData = {
      ...data,
      id: this.generateId(),
    };
    this.postbacks.push(postback);
    return postback;
  }

  getPostbacks(): PostbackData[] {
    return [...this.postbacks];
  }

  getPostbacksByDateRange(startDate: string, endDate: string): PostbackData[] {
    const start = new Date(startDate);
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);

    return this.postbacks.filter(p => {
      const postbackDate = new Date(p.time);
      return postbackDate >= start && postbackDate <= end;
    });
  }

  getPostbacksBySubId(subId: string): PostbackData[] {
    return this.postbacks.filter(p => p.subid === subId);
  }

  getSubIdReport(startDate?: string, endDate?: string) {
    let filteredPostbacks = startDate && endDate
      ? this.getPostbacksByDateRange(startDate, endDate)
      : this.postbacks;

    const report = new Map<string, {
      subid: string;
      leads: number;
      clicks: number;
      revenue: number;
      conversionRate: number;
    }>();

    filteredPostbacks.forEach(postback => {
      const existing = report.get(postback.subid);

      if (existing) {
        if (postback.type === 'lead') {
          existing.leads++;
          existing.revenue += postback.payout;
        } else {
          existing.clicks++;
        }
        existing.conversionRate = existing.clicks > 0
          ? (existing.leads / existing.clicks) * 100
          : 0;
      } else {
        report.set(postback.subid, {
          subid: postback.subid,
          leads: postback.type === 'lead' ? 1 : 0,
          clicks: postback.type === 'click' ? 1 : 0,
          revenue: postback.type === 'lead' ? postback.payout : 0,
          conversionRate: postback.type === 'click' ? 0 : 100,
        });
      }
    });

    return Array.from(report.values()).sort((a, b) => b.revenue - a.revenue);
  }

  getStatistics() {
    const totalClicks = this.postbacks.filter(p => p.type === 'click').length;
    const totalLeads = this.postbacks.filter(p => p.type === 'lead').length;
    const totalRevenue = this.postbacks
      .filter(p => p.type === 'lead')
      .reduce((sum, p) => sum + p.payout, 0);
    const conversionRate = totalClicks > 0 ? (totalLeads / totalClicks) * 100 : 0;

    return {
      totalClicks,
      totalLeads,
      totalRevenue,
      conversionRate,
    };
  }

  saveSettings(settings: PostbackSettings): void {
    this.settings = { ...settings };
  }

  getSettings(): PostbackSettings {
    return { ...this.settings };
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  clearAll(): void {
    this.postbacks = [];
  }
}

// Export singleton instance
export const postbackStorage = new PostbackStorage();
