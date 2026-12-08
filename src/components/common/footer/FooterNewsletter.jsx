import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { FooterMailIcon } from '../../../assets/icons/icons';
import { buttonClick, staggerItem } from '../../../animations/animation';

const FooterNewsletter = ({ newsletter }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null);
  const mailIconRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setStatus({ type: 'error', text: newsletter.errorMessage });
      return;
    }
    setStatus({ type: 'success', text: newsletter.successMessage });
    setEmail('');
  };

  return (
    <motion.div variants={staggerItem} className="min-w-0">
      <h3 className="font-serif text-[20px] font-bold text-[#191820] sm:text-[21px]">
        {newsletter.title}
      </h3>
      <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#4A444D]">
        {newsletter.description}
      </p>

      <form
        onSubmit={handleSubmit}
        noValidate
        onMouseEnter={() => mailIconRef.current?.startAnimation()}
        onMouseLeave={() => mailIconRef.current?.stopAnimation()}
        className="mt-4 flex w-full items-center rounded-full border border-[#EDD3DD] bg-white p-1 shadow-[0_6px_18px_rgba(189,45,92,0.06)] focus-within:border-[#BD2D5C]"
      >
        <span className="flex shrink-0 items-center pl-2.5 text-[#BD2D5C] sm:pl-3">
          <FooterMailIcon ref={mailIconRef} size={17} />
        </span>

        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status) setStatus(null);
          }}
          placeholder={newsletter.placeholder}
          aria-label={newsletter.placeholder}
          className="min-w-0 flex-1 bg-transparent px-2 py-2 text-[12.5px] text-[#191820] placeholder-[#7B727D] focus:outline-none min-[375px]:text-[13px] sm:px-2.5 sm:text-[13.5px]"
        />

        <motion.button
          type="submit"
          {...buttonClick}
          className="shrink-0 cursor-pointer rounded-full bg-[#BD2D5C] px-3.5 py-2 text-[12px] font-medium text-white transition-colors hover:bg-[#A6244E] min-[375px]:px-4 sm:px-5 sm:py-2.5 sm:text-[13px]"
        >
          {newsletter.buttonLabel}
        </motion.button>
      </form>

      {status && (
        <p
          role="status"
          className={`mt-2 text-[12px] font-medium ${
            status.type === 'success' ? 'text-[#2E7D4B]' : 'text-[#BD2D5C]'
          }`}
        >
          {status.text}
        </p>
      )}
    </motion.div>
  );
};

export default FooterNewsletter;
