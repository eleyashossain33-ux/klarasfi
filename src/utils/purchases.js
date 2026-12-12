import { Capacitor } from '@capacitor/core';
import { Purchases } from '@revenuecat/purchases-capacitor';

export const ENTITLEMENT_ID = 'pro';
const PREVIEW_KEY = 'klarasfi_pro_preview';

export const DEFAULT_PLANS = [
  {
    id: 'klarasfi_pro_yearly',
    packageType: 'ANNUAL',
    title: 'SFI D Annual Pass',
    priceString: '399 SEK',
    period: '/ year',
    badge: 'Best Value • Save 58%',
    sub: 'Full access for 12 months (~33 SEK/mo)',
  },
  {
    id: 'klarasfi_pro_monthly',
    packageType: 'MONTHLY',
    title: 'Monthly Pass',
    priceString: '79 SEK',
    period: '/ month',
    badge: 'Flexible',
    sub: 'Cancel anytime in Apple ID Settings',
  },
];

let configured = false;

export function isNativeIos() {
  return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'ios';
}

export function isStoreKitConfigured() {
  return isNativeIos() && Boolean(import.meta.env.VITE_REVENUECAT_IOS_KEY);
}

export async function initPurchases() {
  if (!isStoreKitConfigured() || configured) return;
  try {
    await Purchases.configure({
      apiKey: import.meta.env.VITE_REVENUECAT_IOS_KEY,
    });
    configured = true;
  } catch {
    // Gracefully stay in preview/free state if key not configured yet
  }
}

export async function getProStatus() {
  if (isStoreKitConfigured()) {
    try {
      await initPurchases();
      const { customerInfo } = await Purchases.getCustomerInfo();
      return Boolean(customerInfo?.entitlements?.active?.[ENTITLEMENT_ID]);
    } catch {
      return false;
    }
  }

  try {
    return localStorage.getItem(PREVIEW_KEY) === 'true';
  } catch {
    return false;
  }
}

export async function loadOfferings() {
  if (!isStoreKitConfigured()) {
    return { plans: DEFAULT_PLANS, packagesById: {} };
  }
  try {
    await initPurchases();
    const offerings = await Purchases.getOfferings();
    const current = offerings?.current;
    if (!current?.availablePackages?.length) {
      return { plans: DEFAULT_PLANS, packagesById: {} };
    }
    const packagesById = {};
    const plans = current.availablePackages.map((pkg) => {
      packagesById[pkg.product.identifier] = pkg;
      const isAnnual = pkg.packageType === 'ANNUAL';
      return {
        id: pkg.product.identifier,
        packageType: pkg.packageType,
        title: pkg.product.title || (isAnnual ? 'SFI D Annual Pass' : 'Monthly Pass'),
        priceString: pkg.product.priceString,
        period: isAnnual ? '/ year' : '/ month',
        badge: isAnnual ? 'Best Value • Save 58%' : 'Flexible',
        sub: pkg.product.description || 'Auto-renewable via Apple ID',
      };
    });
    return { plans, packagesById };
  } catch {
    return { plans: DEFAULT_PLANS, packagesById: {} };
  }
}

export async function purchasePlan(planId, packagesById = {}) {
  if (isStoreKitConfigured()) {
    await initPurchases();
    const pkg = packagesById[planId];
    if (!pkg) {
      throw new Error('Subscription product is not loaded from App Store Connect yet.');
    }
    const { customerInfo } = await Purchases.purchasePackage({ aPackage: pkg });
    return Boolean(customerInfo?.entitlements?.active?.[ENTITLEMENT_ID]);
  }

  // Safe local/browser preview mode
  try {
    localStorage.setItem(PREVIEW_KEY, 'true');
  } catch {
    // ignore
  }
  return true;
}

export async function restorePurchases() {
  if (isStoreKitConfigured()) {
    await initPurchases();
    const { customerInfo } = await Purchases.restorePurchases();
    return Boolean(customerInfo?.entitlements?.active?.[ENTITLEMENT_ID]);
  }

  try {
    return localStorage.getItem(PREVIEW_KEY) === 'true';
  } catch {
    return false;
  }
}

export function resetPreviewPro() {
  try {
    localStorage.removeItem(PREVIEW_KEY);
  } catch {
    // ignore
  }
}
