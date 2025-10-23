import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { slideIn, textVariant } from "../utils/motion";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { target } = e;
    const { name, value } = target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Track form submission
    if (typeof gtag !== 'undefined') {
      gtag('event', 'form_submit', {
        event_category: 'contact',
        event_label: 'contact_form'
      });
    }

    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: "Kusa Mchaina",
          from_email: form.email,
          to_email: "mchainajr@gmail.com",
          message: form.message,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setLoading(false);
          alert("Thank you. I will get back to you as soon as possible.");

          // Track successful submission
          if (typeof gtag !== 'undefined') {
            gtag('event', 'form_success', {
              event_category: 'contact',
              event_label: 'contact_form_success'
            });
          }

          setForm({
            name: "",
            email: "",
            message: "",
          });
        },
        (error) => {
          setLoading(false);
          console.error(error);

          // Track form error
          if (typeof gtag !== 'undefined') {
            gtag('event', 'form_error', {
              event_category: 'contact',
              event_label: 'contact_form_error'
            });
          }

          alert("Ahh, something went wrong. Please try again.");
        }
      );
  };

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Get in touch</p>
        <h2 className={styles.sectionHeadText}>Contact.</h2>
      </motion.div>

      <div
        className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden`}
      >
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className='flex-[0.75] bg-gradient-to-br from-black-100 to-gray-900 p-8 rounded-2xl border border-[#00cea8]'
      >
        {/* Professional Links */}
        <div className='mt-6 flex flex-wrap gap-4'>
          <a
            href='https://github.com/kmchaina'
            target='_blank'
            rel='noopener noreferrer'
            onClick={() => {
              if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                  event_category: 'social',
                  event_label: 'github'
                });
              }
            }}
            className='flex items-center gap-2 bg-gradient-to-r from-[#333] to-[#000] px-4 py-2 rounded-lg hover:scale-105 transition-transform duration-200'
          >
            <span className='text-white font-medium'>GitHub</span>
            <span className='text-white text-sm'>↗</span>
          </a>
          <a
            href='mailto:mchainajr@gmail.com'
            onClick={() => {
              if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                  event_category: 'contact',
                  event_label: 'email'
                });
              }
            }}
            className='flex items-center gap-2 bg-gradient-to-r from-[#00cea8] to-[#00a896] px-4 py-2 rounded-lg hover:scale-105 transition-transform duration-200'
          >
            <span className='text-white font-medium'>Email</span>
            <span className='text-white text-sm'>✉</span>
          </a>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className='mt-12 flex flex-col gap-8'
        >
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your Name</span>
            <input
              type='text'
              name='name'
              value={form.name}
              onChange={handleChange}
              placeholder="What's your good name?"
              className='bg-gray-800 py-4 px-6 placeholder:text-gray-400 text-white rounded-lg outline-none border border-[#00cea8] focus:border-[#00cea8] focus:ring-2 focus:ring-[#00cea8]/20 font-medium'
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your email</span>
            <input
              type='email'
              name='email'
              value={form.email}
              onChange={handleChange}
              placeholder="What's your web address?"
              className='bg-gray-800 py-4 px-6 placeholder:text-gray-400 text-white rounded-lg outline-none border border-[#00cea8] focus:border-[#00cea8] focus:ring-2 focus:ring-[#00cea8]/20 font-medium'
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your Message</span>
            <textarea
              rows={7}
              name='message'
              value={form.message}
              onChange={handleChange}
              placeholder='What you want to say?'
              className='bg-gray-800 py-4 px-6 placeholder:text-gray-400 text-white rounded-lg outline-none border border-[#00cea8] focus:border-[#00cea8] focus:ring-2 focus:ring-[#00cea8]/20 font-medium'
            />
          </label>

          <button
            type='submit'
            className='bg-gradient-to-r from-[#00cea8] to-[#00a896] py-3 px-8 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-[#00cea8]/25 hover:shadow-[#00cea8]/40 transition-all duration-300'
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </form>
      </motion.div>

      </div>
    </>
  );
};

export default SectionWrapper(Contact, "contact");
