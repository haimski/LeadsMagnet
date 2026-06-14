export function computeScores(data) {
  const {
    responseTime, closingRate = 30, crm, manualTasksCount = 0,
    adminHours = 10, reviewSystem, newsletter, revenue, returnRate = 40,
    manualTasks = [],
  } = data

  // Detect the 3 new specific manual tasks
  const hasCustomerService = manualTasks.some(t => t.includes('שירות לקוחות'))
  const hasContracts       = manualTasks.some(t => t.includes('חוזים'))
  const hasDataMgmt        = manualTasks.some(t => t.includes('נתונים'))

  let leakScore = 0
  if (responseTime === 'יום-יומיים') leakScore += 15
  if (responseTime === 'יותר מיומיים') leakScore += 25
  leakScore += Math.round((100 - closingRate) * 0.3)
  if (crm === 'לא') leakScore += 20
  if (crm === 'יש אבל לא משתמשים') leakScore += 10
  leakScore += manualTasksCount * 4
  leakScore += Math.min(adminHours * 1.2, 20)
  if (reviewSystem === 'לא') leakScore += 5
  if (newsletter === 'לא') leakScore += 5
  // Bonus weight for the 3 high-impact specific tasks
  if (hasCustomerService) leakScore += 6
  if (hasContracts)       leakScore += 5
  if (hasDataMgmt)        leakScore += 4
  leakScore = Math.min(leakScore, 100)

  const revenueMap = {
    'עד 30K ₪': 30000, '30K-100K ₪': 65000,
    '100K-300K ₪': 200000, '300K+ ₪': 400000,
  }
  const rev = revenueMap[revenue] || 65000
  const monthlyLoss  = Math.round(rev * (leakScore / 100) * 0.18)
  const roiPotential = Math.round(monthlyLoss * 0.7)

  let leadsMgmt = 0
  if (responseTime === 'יותר מיומיים') leadsMgmt += 55
  else if (responseTime === 'יום-יומיים') leadsMgmt += 35
  else if (responseTime === '2-8 שעות') leadsMgmt += 15
  if (crm === 'לא') leadsMgmt += 45
  else if (crm === 'יש אבל לא משתמשים') leadsMgmt += 25
  leadsMgmt = Math.min(leadsMgmt, 100)

  const salesScore = Math.round((100 - closingRate) * 0.6)
  const adminScore = Math.min(manualTasksCount * 14 + adminHours * 2, 100)

  let retentionScore = 0
  if (reviewSystem === 'לא') retentionScore += 40
  if (newsletter === 'לא') retentionScore += 30
  retentionScore += Math.round((100 - returnRate) * 0.3)
  retentionScore = Math.min(retentionScore, 100)

  let marketingScore = 0
  if (newsletter === 'לא') marketingScore += 60
  else if (newsletter === 'לפעמים') marketingScore += 30
  if (reviewSystem === 'לא') marketingScore += 25
  marketingScore = Math.min(marketingScore, 100)

  // Dedicated sub-scores for the 3 specific manual task areas
  let customerServiceScore = 0
  if (hasCustomerService) customerServiceScore = 70 + Math.min(adminHours * 1.5, 30)
  customerServiceScore = Math.min(customerServiceScore, 100)

  let contractsScore = 0
  if (hasContracts) contractsScore = 65 + Math.min(adminHours * 1.2, 35)
  contractsScore = Math.min(contractsScore, 100)

  let dataMgmtScore = 0
  if (hasDataMgmt) dataMgmtScore = 60 + Math.min(adminHours * 1.0, 40)
  dataMgmtScore = Math.min(dataMgmtScore, 100)

  return {
    leakScore, monthlyLoss, roiPotential,
    leadsMgmt, salesScore, adminScore, retentionScore, marketingScore,
    // Specific task flags & scores
    hasCustomerService, hasContracts, hasDataMgmt,
    customerServiceScore, contractsScore, dataMgmtScore,
  }
}

export function formatNIS(n) {
  return '₪' + (n || 0).toLocaleString('he-IL')
}

export function maskPhone(phone) {
  if (!phone || phone.length < 10) return phone
  return phone.slice(0, 3) + '-' + phone.slice(3, 6) + '-' + phone.slice(6, 7) + '***'
}
