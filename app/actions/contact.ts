"use server";

import { Resend } from "resend";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export async function sendContactForm(data: ContactFormData) {
  try {
    // Validate the data
    if (!data.name || !data.email || !data.message) {
      return {
        success: false,
        message: "الرجاء ملء جميع الحقول المطلوبة",
      };
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return {
        success: false,
        message: "الرجاء إدخال بريد إلكتروني صحيح",
      };
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const resendFrom = process.env.RESEND_FROM || "onboarding@resend.dev";
    const resendTo = process.env.RESEND_TO || "alaamarketing@hotmail.com";

    if (!resendApiKey) {
      console.error("RESEND_API_KEY is missing.");
      return {
        success: false,
        message: "خدمة البريد الإلكتروني غير مُعدة. الرجاء التواصل مع المسؤول.",
      };
    }

    const resend = new Resend(resendApiKey);

    // Email content
    const emailBody = `
رسالة جديدة من موقع فورتي فور إكس

الاسم: ${data.name}
البريد الإلكتروني: ${data.email}
رقم الهاتف: ${data.phone || "غير محدد"}

الرسالة:
${data.message}
    `.trim();

    const htmlBody = `
      <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #1a3c68; margin-bottom: 20px;">رسالة جديدة من موقع فورتي فور إكس</h2>
        <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 10px 0;"><strong>الاسم:</strong> ${data.name}</p>
          <p style="margin: 10px 0;"><strong>البريد الإلكتروني:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
          <p style="margin: 10px 0;"><strong>رقم الهاتف:</strong> ${data.phone || "غير محدد"}</p>
        </div>
        <div style="background: #fff; padding: 20px; border: 1px solid #ddd; border-radius: 8px; margin-top: 20px;">
          <h3 style="color: #1a3c68; margin-top: 0;">الرسالة:</h3>
          <p style="white-space: pre-wrap; line-height: 1.6;">${data.message.replace(/\n/g, "<br>")}</p>
        </div>
      </div>
    `;

    // Send email
    const { data: sendResult, error } = await resend.emails.send({
      from: resendFrom,
      to: resendTo,
      reply_to: data.email,
      subject: `رسالة جديدة من ${data.name} - فورتي فور إكس`,
      text: emailBody,
      html: htmlBody,
    });

    if (error) {
      console.error("Resend error:", error);
      return {
        success: false,
        message: "حدث خطأ أثناء إرسال الرسالة. الرجاء المحاولة مرة أخرى.",
      };
    }

    console.log("Email sent successfully:", sendResult?.id);

    return {
      success: true,
      message: "تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.",
    };
  } catch (error: any) {
    console.error("Contact form error:", error);
    
    // Provide more specific error messages
    let errorMessage = "حدث خطأ أثناء إرسال الرسالة. الرجاء المحاولة مرة أخرى.";
    
    if (error.code === "EAUTH") {
      errorMessage = "خطأ في مصادقة البريد الإلكتروني. الرجاء التحقق من إعدادات SMTP.";
    } else if (error.code === "ECONNECTION") {
      errorMessage = "فشل الاتصال بخادم البريد الإلكتروني. الرجاء المحاولة لاحقاً.";
    }

    return {
      success: false,
      message: errorMessage,
    };
  }
}
