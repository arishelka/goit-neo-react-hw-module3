import { FaPhone, FaUser } from 'react-icons/fa6';
import css from './Contact.module.css';

const Contact = ({ contact: { id, name, number }, onDelete }) => {
  return (
    <div className={css.contact}>
      <div className={css.info}>
        <p className={css.text}>
          <FaUser className={css.icon} aria-hidden="true" />
          {name}
        </p>
        <p className={css.text}>
          <FaPhone className={css.icon} aria-hidden="true" />
          {number}
        </p>
      </div>
      <button className={css.button} type="button" onClick={() => onDelete(id)}>
        Delete
      </button>
    </div>
  );
};

export default Contact;
