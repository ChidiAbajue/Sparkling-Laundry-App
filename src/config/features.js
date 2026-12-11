export const FEATURE_STATUS = {
  walletFunding: 'coming-soon',
  loyaltyRewards: 'coming-soon',
  referrals: 'coming-soon',
  giftVouchers: 'coming-soon',
}

export const isFeatureAvailable = feature => FEATURE_STATUS[feature] === 'available'
