import React from "react";
import { useForm } from "react-hook-form";

function Contact() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const submitHandler = (data) => {
    console.log("Form Submitted:", data);
  };

  return (
    <div>
      <h2>Contact Form</h2>

      <form onSubmit={handleSubmit(submitHandler)}>

        <input
          type="text"
          placeholder="Your Name"
          {...register("name", { required: true })}
        />
        {errors.name && <p>Name is required</p>}

        <br />

        <input
          type="email"
          placeholder="Your Email"
          {...register("email", { required: true })}
        />
        {errors.email && <p>Email is required</p>}

        <br />

        <textarea
          placeholder="Your Message"
          {...register("message", { required: true })}
        ></textarea>
        {errors.message && <p>Message is required</p>}

        <br />

        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default Contact;
