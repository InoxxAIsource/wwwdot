/*
  Budget ranges offered on the /ai-automation enquiry form. Shared by the form
  and the API so the two cannot drift apart.

  A budget range is a stated preference, not proof of a real or qualified
  sale. The `qualified_lead` analytics event is a preliminary, budget-based
  signal only.
*/
export type BudgetBand = 'under_3k' | '3k_7k' | '7k_15k' | '15k_plus' | 'not_sure'

export const BUDGET_BANDS: ReadonlyArray<{ value: BudgetBand; label: string }> = [
  { value: 'under_3k', label: 'Under $3,000' },
  { value: '3k_7k', label: '$3,000–$7,000' },
  { value: '7k_15k', label: '$7,000–$15,000' },
  { value: '15k_plus', label: '$15,000+' },
  { value: 'not_sure', label: 'Not sure yet' },
]

export function budgetLabel(value: string): string | null {
  return BUDGET_BANDS.find((b) => b.value === value)?.label ?? null
}
