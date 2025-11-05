import React, { useRef } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { slideIn, textVariant } from "../utils/motion";
import { contactFormSchema, validateEnvVars } from "../utils/validation";

const Contact = () => {
  const formRef = useRef();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(contactFormSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    // Validate environment variables
    if (!validateEnvVars()) {
      toast.error("Configuration error. Please contact the administrator.");
      return;
    }

    // Track form submission
    if (typeof gtag !== 'undefined') {
      gtag('event', 'form_submit', {
        event_category: 'contact',
        event_label: 'contact_form'
      });
    }

    try {
      await emailjs.send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: data.name,
          to_name: "Kusa Mchaina",
          from_email: data.email,
          to_email: "mchainajr@gmail.com",
          message: data.message,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      );

      toast.success("Thank you! I will get back to you as soon as possible.", {
        duration: 5000,
      });

      // Track successful submission
      if (typeof gtag !== 'undefined') {
        gtag('event', 'form_success', {
          event_category: 'contact',
          event_label: 'contact_form_success'
        });
      }

      reset();
    } catch (error) {
      console.error('EmailJS error:', error);
      
      // Track form error
      if (typeof gtag !== 'undefined') {
        gtag('event', 'form_error', {
          event_category: 'contact',
          event_label: 'contact_form_error'
        });
      }

      toast.error(
        error.text || "Something went wrong. Please try again or contact me directly.",
        {
          duration: 5000,
        }
      );
    }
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
            aria-label="Visit Kusa Mchaina's GitHub profile"
            onClick={() => {
              if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                  event_category: 'social',
                  event_label: 'github'
                });
              }
            }}
            className='flex items-center gap-2 bg-gradient-to-r from-[#333] to-[#000] px-4 py-2 rounded-lg hover:scale-105 transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-[#915EFF] focus:ring-offset-2 focus:ring-offset-gray-900'
          >
            <span className='text-white font-medium'>GitHub</span>
            <span className='text-white text-sm' aria-hidden="true">↗</span>
          </a>
          <a
            href='mailto:mchainajr@gmail.com'
            aria-label="Send email to Kusa Mchaina"
            onClick={() => {
              if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                  event_category: 'contact',
                  event_label: 'email'
                });
              }
            }}
            className='flex items-center gap-2 bg-gradient-to-r from-[#00cea8] to-[#00a896] px-4 py-2 rounded-lg hover:scale-105 transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-[#00cea8] focus:ring-offset-2 focus:ring-offset-gray-900'
          >
            <span className='text-white font-medium'>Email</span>
            <span className='text-white text-sm' aria-hidden="true">✉</span>
          </a>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit(onSubmit)}
          className='mt-12 flex flex-col gap-8'
          noValidate
          aria-label="Contact form"
        >
          <label className='flex flex-col' htmlFor="contact-name">
            <span className='text-white font-medium mb-4'>Your Name</span>
            <input
              id="contact-name"
              type='text'
              {...register("name")}
              placeholder="What's your good name?"
              className={`bg-gray-800 py-4 px-6 placeholder:text-gray-400 text-white rounded-lg outline-none border font-medium transition-colors ${
                errors.name
                  ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                  : 'border-[#00cea8] focus:border-[#00cea8] focus:ring-2 focus:ring-[#00cea8]/20'
              }`}
              aria-invalid={errors.name ? "true" : "false"}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <span id="name-error" className="text-red-500 text-sm mt-2" role="alert">
                {errors.name.message}
              </span>
            )}
          </label>
          
          <label className='flex flex-col' htmlFor="contact-email">
            <span className='text-white font-medium mb-4'>Your email</span>
            <input
              id="contact-email"
              type='email'
              {...register("email")}
              placeholder="What's your web address?"
              className={`bg-gray-800 py-4 px-6 placeholder:text-gray-400 text-white rounded-lg outline-none border font-medium transition-colors ${
                errors.email
                  ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                  : 'border-[#00cea8] focus:border-[#00cea8] focus:ring-2 focus:ring-[#00cea8]/20'
              }`}
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <span id="email-error" className="text-red-500 text-sm mt-2" role="alert">
                {errors.email.message}
              </span>
            )}
          </label>
          
          <label className='flex flex-col' htmlFor="contact-message">
            <span className='text-white font-medium mb-4'>Your Message</span>
            <textarea
              id="contact-message"
              rows={7}
              {...register("message")}
              placeholder='What you want to say?'
              className={`bg-gray-800 py-4 px-6 placeholder:text-gray-400 text-white rounded-lg outline-none border font-medium transition-colors resize-y ${
                errors.message
                  ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                  : 'border-[#00cea8] focus:border-[#00cea8] focus:ring-2 focus:ring-[#00cea8]/20'
              }`}
              aria-invalid={errors.message ? "true" : "false"}
              aria-describedby={errors.message ? "message-error" : undefined}
            />
            {errors.message && (
              <span id="message-error" className="text-red-500 text-sm mt-2" role="alert">
                {errors.message.message}
              </span>
            )}
          </label>

          <button
            type='submit'
            disabled={isSubmitting}
            className='bg-gradient-to-r from-[#00cea8] to-[#00a896] py-3 px-8 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-[#00cea8]/25 hover:shadow-[#00cea8]/40 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#00cea8] focus:ring-offset-2 focus:ring-offset-gray-900'
            aria-label={isSubmitting ? "Sending message..." : "Send message"}
          >
            {isSubmitting ? "Sending..." : "Send"}
          </button>
        </form>
      </motion.div>

      </div>
    </>
  );
};

export default SectionWrapper(Contact, "contact");
