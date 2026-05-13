import type { FormEvent } from 'react';
import type { UserQuery, UserStatus } from '../../types/user';

interface SearchFormProps {
  value: UserQuery;
  onChange: (value: UserQuery) => void;
  onSearch: () => void;
  onReset: () => void;
}

const statusOptions: Array<{ value: UserStatus | 'all'; label: string }> = [
  { value: 'all', label: '全部状态' },
  { value: 'active', label: '启用' },
  { value: 'pending', label: '待审核' },
  { value: 'inactive', label: '停用' },
];

export function SearchForm({ value, onChange, onSearch, onReset }: SearchFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch();
  }

  return (
    <form className="search-card" onSubmit={handleSubmit}>
      <label className="form-field">
        <span>姓名</span>
        <input
          value={value.name}
          placeholder="请输入姓名"
          onChange={(event) => onChange({ ...value, name: event.target.value })}
        />
      </label>
      <label className="form-field">
        <span>状态</span>
        <select
          value={value.status}
          onChange={(event) =>
            onChange({ ...value, status: event.target.value as UserStatus | 'all' })
          }
        >
          {statusOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      <div className="search-actions">
        <button className="button button-primary" type="submit">
          搜索
        </button>
        <button className="button button-ghost" type="button" onClick={onReset}>
          重置
        </button>
      </div>
    </form>
  );
}
