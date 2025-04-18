"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import React, { useState } from "react";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user types
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = {
      name: "",
      email: "",
      subject: "",
      message: "",
    };

    // Name validation
    if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
      valid = false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
      valid = false;
    }

    // Subject validation
    if (formData.subject.trim().length < 5) {
      newErrors.subject = "Subject must be at least 5 characters";
      valid = false;
    }

    // Message validation
    if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // In a real application, you would send this data to your server
      await new Promise((resolve) => setTimeout(resolve, 1000));

      console.log(formData);
      setIsSubmitted(true);
      //   toast({
      //     title: "Message sent!",
      //     description: "We'll get back to you as soon as possible.",
      //   });
    } catch (error) {
      //   toast({
      //     title: "Something went wrong.",
      //     description: "Your message couldn't be sent. Please try again.",
      //     variant: "destructive",
      //   });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="lg:max-w-5xl max-w-xl mx-auto pt-20 md:pt-48 lg:pt-72 px-3 sm:px-6 lg:px-0">
      <div className="rounded-xl border-parch-active bg-card p-6 shadow-sm w-full">
        <h1 className="mb-6 text-3xl font-semibold text-center">تماس با ما</h1>
        <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="subject">موضوع</Label>
              <Input
                id="subject"
                name="subject"
                placeholder="موضوع خود را وارد کنید"
                value={formData.subject}
                onChange={handleChange}
              />
              {errors.subject && (
                <p className="text-sm text-destructive">{errors.subject}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">نام و نام خانوادگی</Label>
              <Input
                id="name"
                name="name"
                placeholder="نام و نام خانوادگی خود را وارد کنید"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">ایمیل</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="ایمیل خود را وارد کنید"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">شماره همراه</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="شماره همراه خود را وارد کنید"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">توضیحات</Label>
            <Textarea
              id="message"
              name="message"
              placeholder="پیام خود را اینجا برای‌مان بنویسید..."
              className="min-h-32"
              value={formData.message}
              onChange={handleChange}
            />
            <p className="text-sm text-muted-foreground">
              لطفا تا جایی که امکان دارد جزئیات را ارائه دهید.
            </p>
            {errors.message && (
              <p className="text-sm text-destructive">{errors.message}</p>
            )}
          </div>

          <Button
            type="submit"
            className="ms-auto cursor-pointer"
            disabled={isSubmitting}
          >
            {isSubmitting ? "در حال فرستادن..." : "ارسال"}
          </Button>
        </form>
      </div>
    </main>
  );
};

export default ContactUs;
