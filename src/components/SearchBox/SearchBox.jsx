import { useId } from 'react';
import css from './SearchBox.module.css';

const SearchBox = ({ value, onChange }) => {
  const searchFieldId = useId();

  return (
    <div className={css.searchBox}>
      <label className={css.label} htmlFor={searchFieldId}>
        Find contacts by name
      </label>
      <input
        className={css.input}
        type="text"
        id={searchFieldId}
        value={value}
        onChange={event => onChange(event.target.value)}
      />
    </div>
  );
};

export default SearchBox;
