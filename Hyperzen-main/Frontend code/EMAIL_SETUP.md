# EmailJS Setup Instructions

To enable email sending from your contact form, follow these steps:

## 1. Create an EmailJS Account
1. Go to https://www.emailjs.com/
2. Sign up for a free account
3. Verify your email

## 2. Set up Email Service
1. In your EmailJS dashboard, go to "Email Services"
2. Add a new service (Gmail, Outlook, etc.)
3. Connect your email account and verify

## 3. Create Email Template
1. Go to "Email Templates" in your dashboard
2. Create a new template with these variables:
   - `{{from_name}}` - Sender's name
   - `{{from_email}}` - Sender's email
   - `{{subject}}` - Email subject
   - `{{message}}` - Email message
   - `{{to_email}}` - Recipient email (will be set programmatically)

   Example template:
   ```
   Subject: {{subject}}

   You have received a new message from your website contact form.

   From: {{from_name}} ({{from_email}})

   Message:
   {{message}}

   ---
   This email was sent from your Hyperzen website contact form.
   ```

## 4. Get Your Configuration Values
1. From "Email Services", copy your Service ID
2. From "Email Templates", copy your Template ID
3. From your dashboard, copy your Public Key

## 5. Update Your .env File
Replace the placeholder values in your `.env` file with your actual EmailJS credentials:

```
VITE_EMAILJS_SERVICE_ID=your_actual_service_id
VITE_EMAILJS_TEMPLATE_ID=your_actual_template_id
VITE_EMAILJS_PUBLIC_KEY=your_actual_public_key
```

## 6. Test the Contact Form
1. Restart your development server
2. Fill out the contact form
3. Check both email addresses for the messages

## Troubleshooting
- Make sure your EmailJS account has email quota remaining
- Check the browser console for error messages
- Verify all environment variables are set correctly
- Ensure your email service is properly configured in EmailJS

## Security Note
The Public Key is safe to expose in frontend code, but keep your Service ID and Template ID secure.