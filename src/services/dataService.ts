import dataJson from '../data/data.json';

export interface PackageFeatures {
  audio?: string[];
  lighting?: string[];
  djBooth?: string[];
  setup?: string[];
  liveMusic?: string[];
}

export interface Package {
  id: string;
  name: string;
  slug: string;
  recommendedFor: string[];
  capacity: {
    maxGuests?: number;
    minGuests?: number;
    label: string;
  };
  duration: {
    djHours?: number;
    liveMusicHours?: number;
  };
  shortDescription: string;
  features: PackageFeatures;
  highlight: string;
  featured?: boolean;
}

export interface BusinessInfo {
  phone: string;
  whatsapp: string;
  tagline: string;
  eventTypes: string[];
}

export interface SiteData {
  packages: Package[];
  businessInfo: BusinessInfo;
}

export const getSiteData = (): SiteData => {
  return dataJson as SiteData;
};

export const getPackages = (): Package[] => {
  return dataJson.packages as Package[];
};

export const getBusinessInfo = (): BusinessInfo => {
  return dataJson.businessInfo as BusinessInfo;
};
