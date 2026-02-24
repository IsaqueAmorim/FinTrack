import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import Modal from './Modal';
import {
  buildEmptyRule,
  DateRangeFilter,
  FilterField,
  FilterRule,
  getOperatorsForField,
  operatorLabels,
} from '../../utils/advancedFilters';

interface AdvancedFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  fields: FilterField[];
  rules: FilterRule[];
  dateRange: DateRangeFilter;
  onRulesChange: (rules: FilterRule[]) => void;
  onDateRangeChange: (dateRange: DateRangeFilter) => void;
  onApply: () => void;
  onClear: () => void;
}

const AdvancedFilterModal = ({
  isOpen,
  onClose,
  title,
  fields,
  rules,
  dateRange,
  onRulesChange,
  onDateRangeChange,
  onApply,
  onClear,
}: AdvancedFilterModalProps) => {
  const getField = (fieldKey: string) => fields.find((field) => field.key === fieldKey) ?? fields[0];

  const updateRule = (ruleId: string, updates: Partial<FilterRule>) => {
    onRulesChange(rules.map((rule) => (rule.id === ruleId ? { ...rule, ...updates } : rule)));
  };

  const handleFieldChange = (ruleId: string, fieldKey: string) => {
    const field = getField(fieldKey);
    const defaultOperator = field ? getOperatorsForField(field.type)[0] : 'contains';
    updateRule(ruleId, {
      field: fieldKey,
      operator: defaultOperator,
      value: '',
      valueTo: '',
    });
  };

  const addRule = () => {
    onRulesChange([...rules, buildEmptyRule(fields)]);
  };

  const removeRule = (ruleId: string) => {
    onRulesChange(rules.filter((rule) => rule.id !== ruleId));
  };

  const renderValueInput = (rule: FilterRule) => {
    const field = getField(rule.field);
    if (!field) return null;

    if (field.type === 'select') {
      return (
        <select
          className="w-full star-input p-3"
          value={rule.value}
          onChange={(e) => updateRule(rule.id, { value: e.target.value })}
        >
          <option value="">Selecione...</option>
          {(field.options ?? []).map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      );
    }

    const inputType = field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text';

    if (rule.operator === 'between') {
      return (
        <div className="grid grid-cols-2 gap-3">
          <input
            type={inputType}
            className="w-full star-input p-3"
            placeholder={field.type === 'number' ? 'De' : 'Data inicial'}
            value={rule.value}
            onChange={(e) => updateRule(rule.id, { value: e.target.value })}
          />
          <input
            type={inputType}
            className="w-full star-input p-3"
            placeholder={field.type === 'number' ? 'Até' : 'Data final'}
            value={rule.valueTo ?? ''}
            onChange={(e) => updateRule(rule.id, { valueTo: e.target.value })}
          />
        </div>
      );
    }

    return (
      <input
        type={inputType}
        className="w-full star-input p-3"
        placeholder="Valor"
        value={rule.value}
        onChange={(e) => updateRule(rule.id, { value: e.target.value })}
      />
    );
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidthClass="max-w-3xl">
      <div className="space-y-6 max-h-[75vh] overflow-y-auto pr-1">
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Filtros por campos da grade</h3>
            <button
              type="button"
              onClick={addRule}
              className="px-3 py-2 rounded-lg bg-[#007bff]/15 text-[#00d4ff] hover:bg-[#007bff]/25 transition-colors text-xs font-bold flex items-center gap-2"
            >
              <Plus size={14} />
              Adicionar regra
            </button>
          </div>

          {rules.length === 0 && (
            <p className="text-sm text-zinc-500">Nenhuma regra criada. Clique em "Adicionar regra".</p>
          )}

          <div className="space-y-3">
            {rules.map((rule) => {
              const field = getField(rule.field);
              const operators = field ? getOperatorsForField(field.type) : ['contains'];
              return (
                <div key={rule.id} className="rounded-xl border border-white/10 bg-[#0b0e14]/60 p-3 space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr_auto] gap-3">
                    <select
                      className="w-full star-input p-3"
                      value={rule.field}
                      onChange={(e) => handleFieldChange(rule.id, e.target.value)}
                    >
                      {fields.map((availableField) => (
                        <option key={availableField.key} value={availableField.key}>
                          {availableField.label}
                        </option>
                      ))}
                    </select>

                    <select
                      className="w-full star-input p-3"
                      value={rule.operator}
                      onChange={(e) => updateRule(rule.id, { operator: e.target.value as FilterRule['operator'], value: '', valueTo: '' })}
                    >
                      {operators.map((operator) => (
                        <option key={operator} value={operator}>
                          {operatorLabels[operator]}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => removeRule(rule.id)}
                      className="px-3 py-2 rounded-lg bg-[#ef4444]/10 text-[#ef4444] hover:bg-[#ef4444]/20 transition-colors flex items-center justify-center"
                      title="Remover regra"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {renderValueInput(rule)}
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-3">
          <h3 className="text-sm font-bold text-white">Período (Data inicial e final)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="date"
              className="w-full star-input p-3"
              value={dateRange.startDate}
              onChange={(e) => onDateRangeChange({ ...dateRange, startDate: e.target.value })}
            />
            <input
              type="date"
              className="w-full star-input p-3"
              value={dateRange.endDate}
              onChange={(e) => onDateRangeChange({ ...dateRange, endDate: e.target.value })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={onClear}
            className="w-full px-4 py-3 rounded-xl bg-zinc-800 text-zinc-200 text-sm font-bold hover:bg-zinc-700 transition-colors"
          >
            Limpar filtros
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/10 text-zinc-200 text-sm font-bold hover:bg-zinc-800 transition-colors"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onApply}
            className="w-full px-4 py-3 rounded-xl bg-[#007bff] text-white text-sm font-bold hover:bg-blue-500 transition-colors"
          >
            Aplicar filtros
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default AdvancedFilterModal;
