export type FilterFieldType = 'text' | 'number' | 'date' | 'select';

export type FilterOperator =
  | 'contains'
  | 'equals'
  | 'startsWith'
  | 'gt'
  | 'lt'
  | 'between'
  | 'on'
  | 'before'
  | 'after';

export interface FilterFieldOption {
  value: string;
  label: string;
}

export interface FilterField {
  key: string;
  label: string;
  type: FilterFieldType;
  options?: FilterFieldOption[];
}

export interface FilterRule {
  id: string;
  field: string;
  operator: FilterOperator;
  value: string;
  valueTo?: string;
}

export interface DateRangeFilter {
  startDate: string;
  endDate: string;
}

const operatorByType: Record<FilterFieldType, FilterOperator[]> = {
  text: ['contains', 'equals', 'startsWith'],
  select: ['equals'],
  number: ['equals', 'gt', 'lt', 'between'],
  date: ['on', 'before', 'after', 'between'],
};

export const operatorLabels: Record<FilterOperator, string> = {
  contains: 'Contém',
  equals: 'Igual a',
  startsWith: 'Começa com',
  gt: 'Maior que',
  lt: 'Menor que',
  between: 'Entre',
  on: 'Na data',
  before: 'Antes de',
  after: 'Depois de',
};

export const getOperatorsForField = (fieldType: FilterFieldType): FilterOperator[] => {
  return operatorByType[fieldType];
};

export const buildEmptyRule = (fields: FilterField[]): FilterRule => {
  const firstField = fields[0];
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    field: firstField?.key ?? '',
    operator: firstField ? getOperatorsForField(firstField.type)[0] : 'contains',
    value: '',
    valueTo: '',
  };
};

const normalizeText = (value: unknown): string => String(value ?? '').toLowerCase().trim();

const parseComparableDate = (value: unknown): number | null => {
  if (!value) return null;
  const d = new Date(String(value));
  if (Number.isNaN(d.getTime())) return null;
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

const matchesRule = (value: unknown, rule: FilterRule, fieldType: FilterFieldType): boolean => {
  if (!rule.value && rule.operator !== 'between') return true;

  if (fieldType === 'text' || fieldType === 'select') {
    const current = normalizeText(value);
    const target = normalizeText(rule.value);
    if (!target) return true;

    if (rule.operator === 'equals') return current === target;
    if (rule.operator === 'startsWith') return current.startsWith(target);
    return current.includes(target);
  }

  if (fieldType === 'number') {
    const current = Number(value);
    const target = Number(rule.value);
    if (Number.isNaN(current) || Number.isNaN(target)) return false;

    if (rule.operator === 'equals') return current === target;
    if (rule.operator === 'gt') return current > target;
    if (rule.operator === 'lt') return current < target;
    if (rule.operator === 'between') {
      const targetTo = Number(rule.valueTo);
      if (Number.isNaN(targetTo)) return false;
      return current >= Math.min(target, targetTo) && current <= Math.max(target, targetTo);
    }
    return false;
  }

  if (fieldType === 'date') {
    const current = parseComparableDate(value);
    const target = parseComparableDate(rule.value);
    if (current == null || target == null) return false;

    if (rule.operator === 'on') return current === target;
    if (rule.operator === 'before') return current < target;
    if (rule.operator === 'after') return current > target;
    if (rule.operator === 'between') {
      const targetTo = parseComparableDate(rule.valueTo);
      if (targetTo == null) return false;
      const start = Math.min(target, targetTo);
      const end = Math.max(target, targetTo);
      return current >= start && current <= end;
    }
    return false;
  }

  return true;
};

export const applyAdvancedFilters = <T extends object>(
  rows: T[],
  rules: FilterRule[],
  fields: FilterField[],
  dateRange: DateRangeFilter,
  dateFieldKey: string,
): T[] => {
  const fieldMap = new Map(fields.map((field) => [field.key, field]));

  const validRules = rules.filter((rule) => {
    const field = fieldMap.get(rule.field);
    if (!field) return false;
    if (rule.operator === 'between') return !!rule.value && !!rule.valueTo;
    return !!rule.value;
  });

  const rangeStart = parseComparableDate(dateRange.startDate);
  const rangeEnd = parseComparableDate(dateRange.endDate);

  return rows.filter((row) => {
    const inCustomRange = (() => {
      if (rangeStart == null && rangeEnd == null) return true;
      const rowDate = parseComparableDate((row as any)[dateFieldKey]);
      if (rowDate == null) return false;
      if (rangeStart != null && rowDate < rangeStart) return false;
      if (rangeEnd != null && rowDate > rangeEnd) return false;
      return true;
    })();

    if (!inCustomRange) return false;

    return validRules.every((rule) => {
      const field = fieldMap.get(rule.field);
      if (!field) return true;
      return matchesRule((row as any)[rule.field], rule, field.type);
    });
  });
};
